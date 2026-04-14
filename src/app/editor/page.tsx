"use client";

import { useState } from "react";
import { SiteConfig, siteConfigSchema } from "@/config/site.schema";
import { defaultConfig } from "@/lib/config";
import { CaseStudyData } from "@/types/case-study";
import { generateCaseStudy } from "@/app/actions";
import { PreviewCanvas } from "@/components/PreviewCanvas";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
// removed unused card components
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Wand2, MonitorPlay } from "lucide-react";
import { toast } from "sonner";

export default function EditorPage() {
  const [config, setConfig] = useState<SiteConfig>(defaultConfig);
  const [configStr, setConfigStr] = useState(JSON.stringify(defaultConfig, null, 2));
  const [data, setData] = useState<CaseStudyData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [rawInput, setRawInput] = useState("");

  const handleConfigChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setConfigStr(val);
    try {
      const parsed = JSON.parse(val);
      const validated = siteConfigSchema.parse(parsed);
      setConfig(validated);
      toast.dismiss(); // Dismiss previous errors if fixed
    } catch (_err) {
      // Show Zod error via toast (could be loud on every keystroke, but requested in phase 2)
      // Actually, handling it smoothly without spamming might be better. 
    }
  };

  const handleApplyConfig = () => {
    try {
      const parsed = JSON.parse(configStr);
      const validated = siteConfigSchema.parse(parsed);
      setConfig(validated);
      toast.success("Config updated successfully");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Validation failed";
      toast.error("Invalid Configuration", { description: msg });
    }
  };

  const onGenerate = async () => {
    if (!rawInput.trim()) {
      toast.error("Please provide raw project notes.");
      return;
    }
    
    setIsGenerating(true);
    try {
      const formData = new FormData();
      formData.append("rawInput", rawInput);
      formData.append("voice", config.voice);
      formData.append("basePrompt", config.aiPrompt);

      const result = await generateCaseStudy(formData);
      
      if (result.error) {
        toast.error("AI Generation Failed", { description: result.error });
      } else if (result.success && result.data) {
        setData(result.data);
        toast.success("Case study generated successfully!");
      }
    } catch (_e) {
      toast.error("An unexpected error occurred");
    } finally {
      setIsGenerating(false);
    }
  };

  // Section Toggle Handler
  const toggleSection = (section: string, checked: boolean) => {
    const newSections = checked 
      ? [...config.sections, section] 
      : config.sections.filter(s => s !== section);
    
    const newConfig = { ...config, sections: newSections };
    setConfig(newConfig);
    setConfigStr(JSON.stringify(newConfig, null, 2));
  };

  const availableSections = ["Hero", "Metrics", "Timeline", "Testimonial", "CTA"];

  return (
    <div className="flex h-screen overflow-hidden bg-muted/20">
      {/* Sidebar Editor */}
      <div className="w-1/3 min-w-[400px] border-r bg-background flex flex-col h-full overflow-y-auto hidden md:flex">
        <div className="p-4 border-b bg-card">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <span role="img" aria-label="sparkles">✨</span> CaseFlow AI <span className="text-xs font-normal text-muted-foreground ml-2">Hackathon Template</span>
          </h1>
        </div>

        <Tabs defaultValue="generator" className="flex-1 flex flex-col">
          <TabsList className="w-full justify-start rounded-none border-b px-4 h-12 bg-transparent gap-4">
            <TabsTrigger value="generator" className="data-[state=active]:bg-muted">Generate</TabsTrigger>
            <TabsTrigger value="config" className="data-[state=active]:bg-muted">Site Config</TabsTrigger>
          </TabsList>

          <TabsContent value="generator" className="flex-1 p-4 m-0 overflow-y-auto space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Brand Voice</Label>
                <Select 
                  value={config.voice} 
                  onValueChange={(v: "agency" | "saas" | "freelancer" | "ecommerce" | "consultant" | null) => {
                    if (!v) return;
                    const newConfig = { ...config, voice: v };
                    setConfig(newConfig);
                    setConfigStr(JSON.stringify(newConfig, null, 2));
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a voice" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="agency">Agency</SelectItem>
                    <SelectItem value="saas">SaaS</SelectItem>
                    <SelectItem value="freelancer">Freelancer</SelectItem>
                    <SelectItem value="ecommerce">E-commerce</SelectItem>
                    <SelectItem value="consultant">Consultant</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Enabled Sections</Label>
                <div className="space-y-2 border rounded-md p-3 bg-card">
                  {availableSections.map(sec => (
                    <div key={sec} className="flex items-center justify-between">
                      <Label htmlFor={`sec-${sec}`} className="cursor-pointer">{sec}</Label>
                      <Switch 
                        id={`sec-${sec}`}
                        checked={config.sections.includes(sec)}
                        onCheckedChange={(c) => toggleSection(sec, !!c)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Raw Project Notes</Label>
                <Textarea 
                  placeholder="Paste interview notes, raw stats, and problem descriptions..."
                  className="min-h-[200px] resize-y font-mono text-sm"
                  value={rawInput}
                  onChange={(e) => setRawInput(e.target.value)}
                />
              </div>

              <Button 
                onClick={onGenerate} 
                disabled={isGenerating} 
                className="w-full h-12 text-md font-semibold"
              >
                {isGenerating ? (
                  <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Generating AI Case Study...</>
                ) : (
                  <><Wand2 className="mr-2 h-5 w-5" /> Generate Case Study</>
                )}
              </Button>
              {/* HACKATHON: Monetize/Remix CTA for buyers */}
              <p className="text-xs text-center text-muted-foreground">
                Powered by Anything AI API
              </p>
            </div>
          </TabsContent>

          <TabsContent value="config" className="flex-1 p-4 m-0 overflow-y-auto flex flex-col hide-scrollbar">
            <div className="space-y-2 flex-1 flex flex-col">
              <div className="flex items-center justify-between">
                <Label>site.json <span className="text-muted-foreground font-normal ml-2">(Live Editor)</span></Label>
                <Button variant="outline" size="sm" onClick={handleApplyConfig}>Validate & Apply</Button>
              </div>
              <Textarea 
                value={configStr}
                onChange={handleConfigChange}
                className="flex-1 font-mono text-xs resize-none whitespace-pre border-muted-foreground/20"
                spellCheck={false}
              />
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Main Preview Area */}
      <div className="flex-1 bg-background overflow-y-auto relative hidden md:block">
        {!data && !isGenerating && (
          <div className="absolute inset-0 flex items-center justify-center flex-col z-50" style={{ backgroundColor: config.brand.colors.bg, color: config.brand.colors.text }}>
            <MonitorPlay size={64} className="mb-4 opacity-30" />
            <h2 className="text-2xl font-semibold">Ready for Generation</h2>
            <p className="max-w-sm text-center mt-2 opacity-70">
              Input your raw project notes to see the magic happen. The preview will live-update based on your config.
            </p>
          </div>
        )}
        
        {isGenerating && (
          <div className="absolute inset-0 flex items-center justify-center flex-col z-50" style={{ backgroundColor: config.brand.colors.bg, color: config.brand.colors.text }}>
            <Loader2 size={48} className="animate-spin mb-6" style={{ color: config.brand.colors.primary }} />
            <div className="text-lg font-medium animate-pulse">Drafting content & mapping onto UI...</div>
          </div>
        )}

        <PreviewCanvas config={config} data={data} />
      </div>

      {/* Mobile view warning */}
      <div className="md:hidden flex flex-col items-center justify-center h-full p-6 text-center">
        <MonitorPlay size={48} className="mb-4 text-muted-foreground" />
        <h2 className="text-xl font-bold mb-2">Desktop Recommended</h2>
        <p className="text-muted-foreground">
          The CaseFlow AI Editor is best experienced on a desktop browser. Please open this app on a wider screen.
        </p>
      </div>
    </div>
  );
}
