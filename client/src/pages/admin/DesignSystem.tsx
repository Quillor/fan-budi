import { useState, useRef, useEffect } from "react";
import { AdminLayout } from "@/components/AdminLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Calendar } from "@/components/ui/calendar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command";
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuLabel,
} from "@/components/ui/context-menu";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
} from "@/components/ui/drawer";
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from "@/components/ui/hover-card";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp";
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
} from "@/components/ui/menubar";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from "@/components/ui/pagination";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Bold, Italic, AlignLeft, Info, Moon, Sun, ChevronsUpDown, ChevronDown } from "lucide-react";
import { AppComponentsSection } from "./DesignSystemAppComponents";

type ButtonVariant = "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
type ButtonSize = "default" | "sm" | "lg" | "icon";
type BadgeVariant = "default" | "secondary" | "destructive" | "outline";
type AlertVariant = "default" | "destructive";
type AvatarSizeClass = "h-8 w-8" | "h-10 w-10" | "h-14 w-14";
type SheetSide = "top" | "right" | "bottom" | "left";
type TooltipSide = "top" | "right" | "bottom" | "left";

const SECTIONS = [
  { id: "components", label: "Components", icon: "fa-solid fa-cube" },
  { id: "app-components", label: "App Components", icon: "fa-solid fa-mobile-screen" },
  { id: "typography", label: "Typography", icon: "fa-solid fa-font" },
  { id: "colors", label: "Colors", icon: "fa-solid fa-swatchbook" },
  { id: "spacing", label: "Spacing & Radius", icon: "fa-solid fa-ruler-combined" },
];

function SectionTitle({ id, label }: { id: string; label: string }) {
  return (
    <div id={id} className="mb-6 pt-2">
      <h2 className="text-[22px] font-bold text-neutral-900 dark:text-white">{label}</h2>
      <div className="mt-1 h-px bg-neutral-200 dark:bg-neutral-800" />
    </div>
  );
}

function ComponentBlock({
  title,
  children,
  controls,
}: {
  title: string;
  children: React.ReactNode;
  controls?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden mb-5">
      <div className="px-4 py-2 bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
        <span className="text-[12px] font-mono font-semibold text-neutral-500 dark:text-neutral-400">{title}</span>
      </div>
      <div className="p-5 bg-white dark:bg-neutral-950 flex flex-wrap items-start gap-3">
        {children}
      </div>
      {controls && (
        <div className="px-4 py-3 bg-neutral-50 dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap gap-3 items-center">
          {controls}
        </div>
      )}
    </div>
  );
}

function ControlLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
      {children}
    </span>
  );
}

function ButtonSection() {
  const [variant, setVariant] = useState<ButtonVariant>("default");
  const [size, setSize] = useState<ButtonSize>("default");
  const [disabled, setDisabled] = useState(false);

  const buttonVariants: ButtonVariant[] = ["default", "destructive", "outline", "secondary", "ghost", "link"];
  const buttonSizes: ButtonSize[] = ["default", "sm", "lg", "icon"];

  return (
    <ComponentBlock
      title="Button"
      controls={
        <>
          <ControlLabel>variant:</ControlLabel>
          <Select value={variant} onValueChange={(v: ButtonVariant) => setVariant(v)}>
            <SelectTrigger className="h-7 text-xs w-[120px]" data-testid="ds-button-variant-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {buttonVariants.map((v) => (
                <SelectItem key={v} value={v}>{v}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <ControlLabel>size:</ControlLabel>
          <Select value={size} onValueChange={(v: ButtonSize) => setSize(v)}>
            <SelectTrigger className="h-7 text-xs w-[100px]" data-testid="ds-button-size-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {buttonSizes.map((v) => (
                <SelectItem key={v} value={v}>{v}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <ControlLabel>disabled:</ControlLabel>
          <Switch checked={disabled} onCheckedChange={setDisabled} data-testid="ds-button-disabled-switch" />
        </>
      }
    >
      <Button variant={variant} size={size} disabled={disabled} data-testid="ds-button-preview">
        {size === "icon" ? <Bold /> : "Click me"}
      </Button>
    </ComponentBlock>
  );
}

function BadgeSection() {
  const [variant, setVariant] = useState<BadgeVariant>("default");
  const badgeVariants: BadgeVariant[] = ["default", "secondary", "destructive", "outline"];

  return (
    <ComponentBlock
      title="Badge"
      controls={
        <>
          <ControlLabel>variant:</ControlLabel>
          <Select value={variant} onValueChange={(v: BadgeVariant) => setVariant(v)}>
            <SelectTrigger className="h-7 text-xs w-[120px]" data-testid="ds-badge-variant-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {badgeVariants.map((v) => (
                <SelectItem key={v} value={v}>{v}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      }
    >
      <Badge variant={variant} data-testid="ds-badge-preview">Badge</Badge>
      <Badge variant={variant}>Live</Badge>
      <Badge variant={variant}>New</Badge>
    </ComponentBlock>
  );
}

function AlertSection() {
  const [variant, setVariant] = useState<AlertVariant>("default");
  const alertVariants: AlertVariant[] = ["default", "destructive"];

  return (
    <ComponentBlock
      title="Alert"
      controls={
        <>
          <ControlLabel>variant:</ControlLabel>
          <Select value={variant} onValueChange={(v: AlertVariant) => setVariant(v)}>
            <SelectTrigger className="h-7 text-xs w-[120px]" data-testid="ds-alert-variant-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {alertVariants.map((v) => (
                <SelectItem key={v} value={v}>{v}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      }
    >
      <div className="w-full max-w-sm" data-testid="ds-alert-preview">
        <Alert variant={variant}>
          <Info className="h-4 w-4" />
          <AlertTitle>Alert Title</AlertTitle>
          <AlertDescription>
            This is an alert description providing context.
          </AlertDescription>
        </Alert>
      </div>
    </ComponentBlock>
  );
}

function AvatarSection() {
  const [showImage, setShowImage] = useState(true);
  const [sizeClass, setSizeClass] = useState<AvatarSizeClass>("h-10 w-10");
  const sizeOptions: { value: AvatarSizeClass; label: string }[] = [
    { value: "h-8 w-8", label: "sm (32px)" },
    { value: "h-10 w-10", label: "md (40px)" },
    { value: "h-14 w-14", label: "lg (56px)" },
  ];

  return (
    <ComponentBlock
      title="Avatar"
      controls={
        <>
          <ControlLabel>show image:</ControlLabel>
          <Switch checked={showImage} onCheckedChange={setShowImage} data-testid="ds-avatar-image-switch" />
          <ControlLabel>size:</ControlLabel>
          <Select value={sizeClass} onValueChange={(v: AvatarSizeClass) => setSizeClass(v)}>
            <SelectTrigger className="h-7 text-xs w-[110px]" data-testid="ds-avatar-size-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sizeOptions.map((o) => (
                <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      }
    >
      <Avatar className={sizeClass} data-testid="ds-avatar-preview">
        {showImage && (
          <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
        )}
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
      <Avatar className={sizeClass}>
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>
    </ComponentBlock>
  );
}

function CardSection() {
  const [showHeader, setShowHeader] = useState(true);
  const [showFooter, setShowFooter] = useState(true);

  return (
    <ComponentBlock
      title="Card"
      controls={
        <>
          <ControlLabel>header:</ControlLabel>
          <Switch checked={showHeader} onCheckedChange={setShowHeader} data-testid="ds-card-header-switch" />
          <ControlLabel>footer:</ControlLabel>
          <Switch checked={showFooter} onCheckedChange={setShowFooter} data-testid="ds-card-footer-switch" />
        </>
      }
    >
      <Card className="w-[280px]" data-testid="ds-card-preview">
        {showHeader && (
          <CardHeader>
            <CardTitle>Card Title</CardTitle>
            <CardDescription>Supporting description text below the title.</CardDescription>
          </CardHeader>
        )}
        <CardContent className={showHeader ? "" : "pt-6"}>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">Card body content goes here.</p>
        </CardContent>
        {showFooter && (
          <CardFooter className="flex gap-2">
            <Button size="sm">Save</Button>
            <Button size="sm" variant="outline">Cancel</Button>
          </CardFooter>
        )}
      </Card>
    </ComponentBlock>
  );
}

function TabsSection() {
  const [tabCount, setTabCount] = useState(3);

  const allTabs = [
    { value: "overview", label: "Overview" },
    { value: "stats", label: "Stats" },
    { value: "settings", label: "Settings" },
    { value: "history", label: "History" },
  ];
  const visibleTabs = allTabs.slice(0, tabCount);

  return (
    <ComponentBlock
      title="Tabs"
      controls={
        <>
          <ControlLabel>tab count: {tabCount}</ControlLabel>
          <Slider
            min={2}
            max={4}
            step={1}
            value={[tabCount]}
            onValueChange={([v]) => setTabCount(v)}
            className="w-24"
            data-testid="ds-tabs-count-slider"
          />
        </>
      }
    >
      <Tabs defaultValue="overview" className="w-full max-w-md" data-testid="ds-tabs-preview">
        <TabsList>
          {visibleTabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} data-testid={`ds-tab-${tab.value}`}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {visibleTabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2">{tab.label} tab content.</p>
          </TabsContent>
        ))}
      </Tabs>
    </ComponentBlock>
  );
}

function InputSection() {
  const [value, setValue] = useState("");
  const [disabled, setDisabled] = useState(false);
  const [inputType, setInputType] = useState<"text" | "password" | "email" | "number">("text");

  const inputTypes: ("text" | "password" | "email" | "number")[] = ["text", "password", "email", "number"];

  return (
    <ComponentBlock
      title="Input"
      controls={
        <>
          <ControlLabel>type:</ControlLabel>
          <Select value={inputType} onValueChange={(v: "text" | "password" | "email" | "number") => setInputType(v)}>
            <SelectTrigger className="h-7 text-xs w-[100px]" data-testid="ds-input-type-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {inputTypes.map((t) => (
                <SelectItem key={t} value={t}>{t}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <ControlLabel>disabled:</ControlLabel>
          <Switch checked={disabled} onCheckedChange={setDisabled} data-testid="ds-input-disabled-switch" />
        </>
      }
    >
      <Input
        className="max-w-xs"
        type={inputType}
        placeholder="Placeholder text…"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={disabled}
        data-testid="ds-input-preview"
      />
    </ComponentBlock>
  );
}

function TextareaSection() {
  const [rows, setRows] = useState(3);
  const [disabled, setDisabled] = useState(false);

  return (
    <ComponentBlock
      title="Textarea"
      controls={
        <>
          <ControlLabel>rows: {rows}</ControlLabel>
          <Slider
            min={2}
            max={8}
            step={1}
            value={[rows]}
            onValueChange={([v]) => setRows(v)}
            className="w-24"
            data-testid="ds-textarea-rows-slider"
          />
          <ControlLabel>disabled:</ControlLabel>
          <Switch checked={disabled} onCheckedChange={setDisabled} data-testid="ds-textarea-disabled-switch" />
        </>
      }
    >
      <Textarea
        className="max-w-sm"
        placeholder="Write something here…"
        rows={rows}
        disabled={disabled}
        data-testid="ds-textarea-preview"
      />
    </ComponentBlock>
  );
}

function LabelSection() {
  const [required, setRequired] = useState(false);
  const [disabled, setDisabled] = useState(false);

  return (
    <ComponentBlock
      title="Label"
      controls={
        <>
          <ControlLabel>required:</ControlLabel>
          <Switch checked={required} onCheckedChange={setRequired} data-testid="ds-label-required-switch" />
          <ControlLabel>disabled (on child):</ControlLabel>
          <Switch checked={disabled} onCheckedChange={setDisabled} data-testid="ds-label-disabled-switch" />
        </>
      }
    >
      <div className="flex flex-col gap-1.5" data-testid="ds-label-preview">
        <Label htmlFor="ds-label-input" className={disabled ? "opacity-50" : ""}>
          Email address{required && <span className="text-red-500 ml-0.5">*</span>}
        </Label>
        <Input
          id="ds-label-input"
          placeholder="you@example.com"
          className="max-w-xs"
          disabled={disabled}
        />
      </div>
    </ComponentBlock>
  );
}

function CheckboxSection() {
  const [checked, setChecked] = useState(false);
  const [disabled, setDisabled] = useState(false);

  return (
    <ComponentBlock
      title="Checkbox"
      controls={
        <>
          <ControlLabel>checked:</ControlLabel>
          <Switch checked={checked} onCheckedChange={setChecked} data-testid="ds-checkbox-checked-switch" />
          <ControlLabel>disabled:</ControlLabel>
          <Switch checked={disabled} onCheckedChange={setDisabled} data-testid="ds-checkbox-disabled-switch" />
        </>
      }
    >
      <div className="flex items-center gap-2">
        <Checkbox
          id="ds-cb"
          checked={checked}
          onCheckedChange={(v) => setChecked(!!v)}
          disabled={disabled}
          data-testid="ds-checkbox-preview"
        />
        <label htmlFor="ds-cb" className="text-sm text-neutral-700 dark:text-neutral-300 cursor-pointer">
          Accept terms and conditions
        </label>
      </div>
    </ComponentBlock>
  );
}

function RadioGroupSection() {
  const [value, setValue] = useState("option1");
  const [disabled, setDisabled] = useState(false);

  return (
    <ComponentBlock
      title="RadioGroup"
      controls={
        <>
          <ControlLabel>disabled:</ControlLabel>
          <Switch checked={disabled} onCheckedChange={setDisabled} data-testid="ds-radio-disabled-switch" />
        </>
      }
    >
      <RadioGroup value={value} onValueChange={setValue} disabled={disabled} data-testid="ds-radio-preview">
        {["option1", "option2", "option3"].map((opt, i) => (
          <div key={opt} className="flex items-center gap-2">
            <RadioGroupItem value={opt} id={`ds-radio-${opt}`} data-testid={`ds-radio-item-${i + 1}`} />
            <Label htmlFor={`ds-radio-${opt}`}>Option {i + 1}</Label>
          </div>
        ))}
      </RadioGroup>
    </ComponentBlock>
  );
}

function SwitchSection() {
  const [checked, setChecked] = useState(false);
  const [disabled, setDisabled] = useState(false);

  return (
    <ComponentBlock
      title="Switch"
      controls={
        <>
          <ControlLabel>disabled:</ControlLabel>
          <Switch checked={disabled} onCheckedChange={setDisabled} data-testid="ds-switch-disabled-switch" />
        </>
      }
    >
      <div className="flex items-center gap-2">
        <Switch
          id="ds-sw"
          checked={checked}
          onCheckedChange={setChecked}
          disabled={disabled}
          data-testid="ds-switch-preview"
        />
        <label htmlFor="ds-sw" className="text-sm text-neutral-700 dark:text-neutral-300">
          {checked ? "Enabled" : "Disabled"}
        </label>
      </div>
    </ComponentBlock>
  );
}

function SliderSection() {
  const [value, setValue] = useState([50]);
  const [disabled, setDisabled] = useState(false);
  const [step, setStep] = useState(1);

  return (
    <ComponentBlock
      title="Slider"
      controls={
        <>
          <ControlLabel>step:</ControlLabel>
          <Select value={String(step)} onValueChange={(v) => setStep(Number(v))}>
            <SelectTrigger className="h-7 text-xs w-[70px]" data-testid="ds-slider-step-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 5, 10, 25].map((s) => (
                <SelectItem key={s} value={String(s)}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <ControlLabel>disabled:</ControlLabel>
          <Switch checked={disabled} onCheckedChange={setDisabled} data-testid="ds-slider-disabled-switch" />
        </>
      }
    >
      <div className="w-full max-w-xs">
        <Slider
          min={0}
          max={100}
          step={step}
          value={value}
          onValueChange={setValue}
          disabled={disabled}
          data-testid="ds-slider-preview"
        />
        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2">Value: {value[0]}</p>
      </div>
    </ComponentBlock>
  );
}

function ProgressSection() {
  const [value, setValue] = useState(40);

  return (
    <ComponentBlock
      title="Progress"
      controls={
        <>
          <ControlLabel>value: {value}%</ControlLabel>
          <Slider
            min={0}
            max={100}
            step={1}
            value={[value]}
            onValueChange={([v]) => setValue(v)}
            className="w-32"
            data-testid="ds-progress-slider"
          />
        </>
      }
    >
      <Progress value={value} className="w-full max-w-sm" data-testid="ds-progress-preview" />
    </ComponentBlock>
  );
}

function SkeletonSection() {
  const [variant, setVariant] = useState<"card" | "list" | "avatar">("card");

  return (
    <ComponentBlock
      title="Skeleton"
      controls={
        <>
          <ControlLabel>pattern:</ControlLabel>
          <Select value={variant} onValueChange={(v: "card" | "list" | "avatar") => setVariant(v)}>
            <SelectTrigger className="h-7 text-xs w-[90px]" data-testid="ds-skeleton-variant-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="card">card</SelectItem>
              <SelectItem value="list">list</SelectItem>
              <SelectItem value="avatar">avatar</SelectItem>
            </SelectContent>
          </Select>
        </>
      }
    >
      <div className="w-full max-w-xs" data-testid="ds-skeleton-preview">
        {variant === "card" && (
          <div className="flex flex-col gap-2">
            <Skeleton className="h-32 w-full rounded-xl" />
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        )}
        {variant === "list" && (
          <div className="flex flex-col gap-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-full flex-shrink-0" />
                <div className="flex flex-col gap-1.5 flex-1">
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-3 w-3/4" />
                </div>
              </div>
            ))}
          </div>
        )}
        {variant === "avatar" && (
          <div className="flex items-center gap-3">
            <Skeleton className="h-14 w-14 rounded-full" />
            <div className="flex flex-col gap-2 flex-1">
              <Skeleton className="h-5 w-1/3" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-3 w-2/3" />
            </div>
          </div>
        )}
      </div>
    </ComponentBlock>
  );
}

function ToggleSection() {
  const [pressed, setPressed] = useState(false);
  const [variant, setVariant] = useState<"default" | "outline">("default");

  return (
    <ComponentBlock
      title="Toggle"
      controls={
        <>
          <ControlLabel>variant:</ControlLabel>
          <Select value={variant} onValueChange={(v: "default" | "outline") => setVariant(v)}>
            <SelectTrigger className="h-7 text-xs w-[100px]" data-testid="ds-toggle-variant-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="default">default</SelectItem>
              <SelectItem value="outline">outline</SelectItem>
            </SelectContent>
          </Select>
        </>
      }
    >
      <Toggle
        variant={variant}
        pressed={pressed}
        onPressedChange={setPressed}
        aria-label="Toggle bold"
        data-testid="ds-toggle-preview"
      >
        <Bold className="h-4 w-4" />
        Bold
      </Toggle>
      <Toggle variant={variant} aria-label="Toggle italic" data-testid="ds-toggle-italic">
        <Italic className="h-4 w-4" />
        Italic
      </Toggle>
      <Toggle variant={variant} aria-label="Toggle align" data-testid="ds-toggle-align">
        <AlignLeft className="h-4 w-4" />
        Align
      </Toggle>
    </ComponentBlock>
  );
}

function ToggleGroupSection() {
  const [type, setType] = useState<"single" | "multiple">("multiple");

  return (
    <ComponentBlock
      title="ToggleGroup"
      controls={
        <>
          <ControlLabel>type:</ControlLabel>
          <Select value={type} onValueChange={(v: "single" | "multiple") => setType(v)}>
            <SelectTrigger className="h-7 text-xs w-[100px]" data-testid="ds-togglegroup-type-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="single">single</SelectItem>
              <SelectItem value="multiple">multiple</SelectItem>
            </SelectContent>
          </Select>
        </>
      }
    >
      <ToggleGroup type={type} data-testid="ds-togglegroup-preview">
        <ToggleGroupItem value="bold" aria-label="Bold" data-testid="ds-tg-bold">
          <Bold className="h-4 w-4" />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Italic" data-testid="ds-tg-italic">
          <Italic className="h-4 w-4" />
        </ToggleGroupItem>
        <ToggleGroupItem value="align" aria-label="Align left" data-testid="ds-tg-align">
          <AlignLeft className="h-4 w-4" />
        </ToggleGroupItem>
      </ToggleGroup>
    </ComponentBlock>
  );
}

function SelectSection() {
  const [value, setValue] = useState("");
  const [disabled, setDisabled] = useState(false);

  return (
    <ComponentBlock
      title="Select"
      controls={
        <>
          <ControlLabel>disabled:</ControlLabel>
          <Switch checked={disabled} onCheckedChange={setDisabled} data-testid="ds-select-disabled-switch" />
        </>
      }
    >
      <Select value={value} onValueChange={setValue} disabled={disabled}>
        <SelectTrigger className="w-[200px]" data-testid="ds-select-preview">
          <SelectValue placeholder="Choose an option…" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="option1">Option One</SelectItem>
          <SelectItem value="option2">Option Two</SelectItem>
          <SelectItem value="option3">Option Three</SelectItem>
        </SelectContent>
      </Select>
    </ComponentBlock>
  );
}

function AccordionSection() {
  const [type, setType] = useState<"single" | "multiple">("single");

  return (
    <ComponentBlock
      title="Accordion"
      controls={
        <>
          <ControlLabel>type:</ControlLabel>
          <Select value={type} onValueChange={(v: "single" | "multiple") => setType(v)}>
            <SelectTrigger className="h-7 text-xs w-[100px]" data-testid="ds-accordion-type-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="single">single</SelectItem>
              <SelectItem value="multiple">multiple</SelectItem>
            </SelectContent>
          </Select>
        </>
      }
    >
      <Accordion type={type} collapsible={type === "single" ? true : undefined} className="w-full max-w-md" data-testid="ds-accordion-preview">
        <AccordionItem value="item-1">
          <AccordionTrigger data-testid="ds-accordion-trigger-1">Is it accessible?</AccordionTrigger>
          <AccordionContent>
            Yes. It adheres to the WAI-ARIA design pattern.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger data-testid="ds-accordion-trigger-2">Is it unstyled?</AccordionTrigger>
          <AccordionContent>
            Yes. It's unstyled by default, giving you freedom over the look and feel.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger data-testid="ds-accordion-trigger-3">Is it animated?</AccordionTrigger>
          <AccordionContent>
            Yes. It's animated by default, but you can disable it if you prefer.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </ComponentBlock>
  );
}

function DialogSection() {
  const [showFooter, setShowFooter] = useState(true);

  return (
    <ComponentBlock
      title="Dialog"
      controls={
        <>
          <ControlLabel>footer:</ControlLabel>
          <Switch checked={showFooter} onCheckedChange={setShowFooter} data-testid="ds-dialog-footer-switch" />
        </>
      }
    >
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" data-testid="ds-dialog-trigger">Open Dialog</Button>
        </DialogTrigger>
        <DialogContent data-testid="ds-dialog-content">
          <DialogHeader>
            <DialogTitle>Dialog Title</DialogTitle>
            <DialogDescription>
              This is a dialog description. It provides context about the dialog action.
            </DialogDescription>
          </DialogHeader>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">Dialog body content goes here.</p>
          {showFooter && (
            <DialogFooter>
              <Button variant="outline">Cancel</Button>
              <Button>Confirm</Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>
    </ComponentBlock>
  );
}

function AlertDialogSection() {
  return (
    <ComponentBlock title="AlertDialog">
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="destructive" data-testid="ds-alert-dialog-trigger">Delete Item</Button>
        </AlertDialogTrigger>
        <AlertDialogContent data-testid="ds-alert-dialog-content">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your item.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </ComponentBlock>
  );
}

function SheetSection() {
  const [side, setSide] = useState<SheetSide>("right");
  const sides: SheetSide[] = ["top", "right", "bottom", "left"];

  return (
    <ComponentBlock
      title="Sheet"
      controls={
        <>
          <ControlLabel>side:</ControlLabel>
          <Select value={side} onValueChange={(v: SheetSide) => setSide(v)}>
            <SelectTrigger className="h-7 text-xs w-[90px]" data-testid="ds-sheet-side-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sides.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      }
    >
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" data-testid="ds-sheet-trigger">Open Sheet</Button>
        </SheetTrigger>
        <SheetContent side={side} data-testid="ds-sheet-content">
          <SheetHeader>
            <SheetTitle>Sheet Title</SheetTitle>
            <SheetDescription>
              Sheet slides in from the {side}. Useful for forms or detail panels.
            </SheetDescription>
          </SheetHeader>
          <div className="mt-4">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">Sheet body content.</p>
          </div>
        </SheetContent>
      </Sheet>
    </ComponentBlock>
  );
}

function PopoverSection() {
  const [align, setAlign] = useState<"center" | "start" | "end">("center");

  return (
    <ComponentBlock
      title="Popover"
      controls={
        <>
          <ControlLabel>align:</ControlLabel>
          <Select value={align} onValueChange={(v: "center" | "start" | "end") => setAlign(v)}>
            <SelectTrigger className="h-7 text-xs w-[90px]" data-testid="ds-popover-align-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="start">start</SelectItem>
              <SelectItem value="center">center</SelectItem>
              <SelectItem value="end">end</SelectItem>
            </SelectContent>
          </Select>
        </>
      }
    >
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" data-testid="ds-popover-trigger">Open Popover</Button>
        </PopoverTrigger>
        <PopoverContent align={align} data-testid="ds-popover-content">
          <p className="text-sm text-neutral-700 dark:text-neutral-300">
            This is popover content. Use it for contextual information or controls.
          </p>
        </PopoverContent>
      </Popover>
    </ComponentBlock>
  );
}

function DropdownMenuSection() {
  const [showCheckbox, setShowCheckbox] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  return (
    <ComponentBlock
      title="DropdownMenu"
      controls={
        <>
          <ControlLabel>checkbox item:</ControlLabel>
          <Switch checked={showCheckbox} onCheckedChange={setShowCheckbox} data-testid="ds-dropdown-checkbox-switch" />
        </>
      }
    >
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" data-testid="ds-dropdown-trigger">Open Menu</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent data-testid="ds-dropdown-content">
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem data-testid="ds-dropdown-item-profile">Profile</DropdownMenuItem>
          <DropdownMenuItem data-testid="ds-dropdown-item-settings">Settings</DropdownMenuItem>
          {showCheckbox && (
            <DropdownMenuCheckboxItem
              checked={bookmarked}
              onCheckedChange={setBookmarked}
              data-testid="ds-dropdown-checkbox-item"
            >
              Bookmarked
            </DropdownMenuCheckboxItem>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem data-testid="ds-dropdown-item-logout" className="text-red-600 dark:text-red-400">
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ComponentBlock>
  );
}

function TooltipSection() {
  const [side, setSide] = useState<TooltipSide>("top");
  const sides: TooltipSide[] = ["top", "right", "bottom", "left"];

  return (
    <ComponentBlock
      title="Tooltip"
      controls={
        <>
          <ControlLabel>side:</ControlLabel>
          <Select value={side} onValueChange={(v: TooltipSide) => setSide(v)}>
            <SelectTrigger className="h-7 text-xs w-[90px]" data-testid="ds-tooltip-side-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sides.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      }
    >
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" data-testid="ds-tooltip-trigger">Hover me</Button>
        </TooltipTrigger>
        <TooltipContent side={side} data-testid="ds-tooltip-content">
          <p>This is a tooltip ({side})</p>
        </TooltipContent>
      </Tooltip>
    </ComponentBlock>
  );
}

function SeparatorSection() {
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">("horizontal");

  return (
    <ComponentBlock
      title="Separator"
      controls={
        <>
          <ControlLabel>orientation:</ControlLabel>
          <Select value={orientation} onValueChange={(v: "horizontal" | "vertical") => setOrientation(v)}>
            <SelectTrigger className="h-7 text-xs w-[110px]" data-testid="ds-separator-orientation-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="horizontal">horizontal</SelectItem>
              <SelectItem value="vertical">vertical</SelectItem>
            </SelectContent>
          </Select>
        </>
      }
    >
      {orientation === "horizontal" ? (
        <div className="w-full max-w-sm space-y-2">
          <p className="text-sm text-neutral-700 dark:text-neutral-300">Above separator</p>
          <Separator orientation="horizontal" data-testid="ds-separator-preview" />
          <p className="text-sm text-neutral-700 dark:text-neutral-300">Below separator</p>
        </div>
      ) : (
        <div className="flex items-center gap-4 h-10">
          <span className="text-sm text-neutral-700 dark:text-neutral-300">Left</span>
          <Separator orientation="vertical" className="h-full" data-testid="ds-separator-preview" />
          <span className="text-sm text-neutral-700 dark:text-neutral-300">Right</span>
        </div>
      )}
    </ComponentBlock>
  );
}

function TableSection() {
  const [showCaption, setShowCaption] = useState(false);

  const rows = [
    { name: "Alice", role: "Admin", status: "Active" },
    { name: "Bob", role: "Editor", status: "Inactive" },
    { name: "Carol", role: "Viewer", status: "Active" },
  ];

  return (
    <ComponentBlock
      title="Table"
      controls={
        <>
          <ControlLabel>caption:</ControlLabel>
          <Switch checked={showCaption} onCheckedChange={setShowCaption} data-testid="ds-table-caption-switch" />
        </>
      }
    >
      <div className="w-full max-w-lg" data-testid="ds-table-preview">
        <Table>
          {showCaption && (
            <caption className="mt-4 text-sm text-muted-foreground">A list of users and their roles.</caption>
          )}
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.name} data-testid={`ds-table-row-${row.name.toLowerCase()}`}>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.role}</TableCell>
                <TableCell>
                  <Badge variant={row.status === "Active" ? "default" : "secondary"}>
                    {row.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </ComponentBlock>
  );
}

const TYPOGRAPHY_TOKENS = [
  {
    label: "heading-3",
    className: "type-heading-3",
    sample: "Heading Three",
    tokens: {
      family: "Sofia Sans Extra Condensed",
      size: "24px",
      weight: "600",
      lineHeight: "120%",
      letterSpacing: "-0.48px",
    },
  },
  {
    label: "heading-4",
    className: "type-heading-4",
    sample: "Heading Four",
    tokens: {
      family: "Sofia Sans Extra Condensed",
      size: "20px",
      weight: "600",
      lineHeight: "120%",
      letterSpacing: "-0.4px",
    },
  },
  {
    label: "body-bold",
    className: "type-body-bold",
    sample: "Body Bold — The quick brown fox",
    tokens: {
      family: "Inter",
      size: "16px",
      weight: "600",
      lineHeight: "24px",
      letterSpacing: "0px",
    },
  },
  {
    label: "body",
    className: "type-body",
    sample: "Body Regular — The quick brown fox jumps over the lazy dog",
    tokens: {
      family: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "150%",
      letterSpacing: "0px",
    },
  },
  {
    label: "small-bold",
    className: "type-small-bold",
    sample: "Small Bold — The quick brown fox",
    tokens: {
      family: "Inter",
      size: "14px",
      weight: "600",
      lineHeight: "21px",
      letterSpacing: "0.07px",
    },
  },
  {
    label: "small",
    className: "type-small",
    sample: "Small Regular — The quick brown fox jumps over",
    tokens: {
      family: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "21px",
      letterSpacing: "0.07px",
    },
  },
  {
    label: "mini-bold",
    className: "type-mini-bold",
    sample: "Mini Bold — The quick brown fox",
    tokens: {
      family: "Inter",
      size: "12px",
      weight: "600",
      lineHeight: "16px",
      letterSpacing: "0.18px",
    },
  },
  {
    label: "mini",
    className: "type-mini",
    sample: "Mini Regular — The quick brown fox",
    tokens: {
      family: "Inter",
      size: "12px",
      weight: "400",
      lineHeight: "16px",
      letterSpacing: "0.18px",
    },
  },
  {
    label: "micro-bold",
    className: "type-micro-bold",
    sample: "Micro Bold",
    tokens: {
      family: "Inter",
      size: "8px",
      weight: "600",
      lineHeight: "normal",
      letterSpacing: "0px",
    },
  },
  {
    label: "micro",
    className: "type-micro",
    sample: "Micro Regular",
    tokens: {
      family: "Inter",
      size: "8px",
      weight: "400",
      lineHeight: "normal",
      letterSpacing: "0px",
    },
  },
];

function TypographySection() {
  return (
    <div>
      <SectionTitle id="typography" label="Typography" />
      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden">
        <div className="px-5 py-2 bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
          <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
            Token — Specimen — family · size · weight · line-height · letter-spacing
          </span>
        </div>
        {TYPOGRAPHY_TOKENS.map((t, i) => (
          <div
            key={t.label}
            className={`flex flex-col gap-1.5 px-5 py-4 bg-white dark:bg-neutral-950 ${i !== TYPOGRAPHY_TOKENS.length - 1 ? "border-b border-neutral-100 dark:border-neutral-800" : ""}`}
            data-testid={`ds-type-${t.label}`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <code className="text-[11px] px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 font-mono flex-shrink-0">
                .type-{t.label}
              </code>
              <span className="text-[10px] text-neutral-400 dark:text-neutral-500">
                {t.tokens.family} · {t.tokens.size} · w{t.tokens.weight} · lh {t.tokens.lineHeight} · ls {t.tokens.letterSpacing}
              </span>
            </div>
            <span className={`${t.className} text-neutral-900 dark:text-white`}>{t.sample}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface SwatchDef {
  name: string;
  light: string;
  dark: string;
}

interface TokenGroup {
  label: string;
  swatches: SwatchDef[];
}

const LEVEL1_RAMPS: TokenGroup[] = [
  {
    label: "Neutral",
    swatches: [
      { name: "--ramp-neutral-0", light: "#ffffff", dark: "#ffffff" },
      { name: "--ramp-neutral-50", light: "#fafafa", dark: "#fafafa" },
      { name: "--ramp-neutral-100", light: "#f5f5f5", dark: "#f5f5f5" },
      { name: "--ramp-neutral-200", light: "#e5e5e5", dark: "#e5e5e5" },
      { name: "--ramp-neutral-300", light: "#d4d4d4", dark: "#d4d4d4" },
      { name: "--ramp-neutral-400", light: "#a3a3a3", dark: "#a3a3a3" },
      { name: "--ramp-neutral-500", light: "#737373", dark: "#737373" },
      { name: "--ramp-neutral-600", light: "#525252", dark: "#525252" },
      { name: "--ramp-neutral-700", light: "#404040", dark: "#404040" },
      { name: "--ramp-neutral-800", light: "#262626", dark: "#262626" },
      { name: "--ramp-neutral-900", light: "#171717", dark: "#171717" },
      { name: "--ramp-neutral-950", light: "#0a0a0a", dark: "#0a0a0a" },
    ],
  },
  {
    label: "Brand (Red)",
    swatches: [
      { name: "--ramp-red-50", light: "#fef2f2", dark: "#fef2f2" },
      { name: "--ramp-red-100", light: "#fee2e2", dark: "#fee2e2" },
      { name: "--ramp-red-600", light: "#dc2626", dark: "#dc2626" },
      { name: "--ramp-red-700", light: "#b91c1c", dark: "#b91c1c" },
    ],
  },
  {
    label: "State",
    swatches: [
      { name: "--ramp-blue-100", light: "#dbeafe", dark: "#dbeafe" },
      { name: "--ramp-blue-600", light: "#2563eb", dark: "#2563eb" },
      { name: "--ramp-green-100", light: "#dcfce7", dark: "#dcfce7" },
      { name: "--ramp-green-600", light: "#16a34a", dark: "#16a34a" },
      { name: "--ramp-yellow-100", light: "#fef9c3", dark: "#fef9c3" },
      { name: "--ramp-yellow-600", light: "#ca8a04", dark: "#ca8a04" },
    ],
  },
];

const LEVEL2_SEMANTIC: TokenGroup[] = [
  {
    label: "Ink / Text",
    swatches: [
      { name: "--color-ink-primary", light: "#0a0a0a", dark: "#ffffff" },
      { name: "--color-ink-secondary", light: "#404040", dark: "#d4d4d4" },
      { name: "--color-ink-tertiary", light: "#525252", dark: "#a3a3a3" },
      { name: "--color-ink-disabled", light: "#a3a3a3", dark: "#525252" },
      { name: "--color-ink-inverse", light: "#ffffff", dark: "#0a0a0a" },
      { name: "--color-ink-on-badge", light: "#404040", dark: "#d4d4d4" },
    ],
  },
  {
    label: "Surface",
    swatches: [
      { name: "--color-surface", light: "#ffffff", dark: "#0a0a0a" },
      { name: "--color-surface-raised", light: "#fafafa", dark: "#171717" },
      { name: "--color-surface-overlay", light: "#f5f5f5", dark: "#262626" },
      { name: "--color-surface-hover", light: "#f5f5f5", dark: "#262626" },
    ],
  },
  {
    label: "Border / Line",
    swatches: [
      { name: "--color-line", light: "#e5e5e5", dark: "#262626" },
      { name: "--color-line-subtle", light: "#f5f5f5", dark: "#262626" },
    ],
  },
  {
    label: "Icons",
    swatches: [
      { name: "--color-icon-primary", light: "#0a0a0a", dark: "#ffffff" },
      { name: "--color-icon-secondary", light: "#525252", dark: "#a3a3a3" },
      { name: "--color-icon-muted", light: "#a3a3a3", dark: "#525252" },
    ],
  },
  {
    label: "Brand / Action",
    swatches: [
      { name: "--color-brand", light: "#dc2626", dark: "#dc2626" },
      { name: "--color-brand-hover", light: "#b91c1c", dark: "#b91c1c" },
      { name: "--color-brand-subtle", light: "#fef2f2", dark: "rgba(220,38,38,0.12)" },
      { name: "--color-brand-muted", light: "#fee2e2", dark: "rgba(220,38,38,0.20)" },
    ],
  },
  {
    label: "State — Info",
    swatches: [
      { name: "--color-state-info-bg", light: "#dbeafe", dark: "rgba(37,99,235,0.15)" },
      { name: "--color-state-info-fg", light: "#2563eb", dark: "#93c5fd" },
    ],
  },
  {
    label: "State — Success",
    swatches: [
      { name: "--color-state-success-bg", light: "#dcfce7", dark: "rgba(22,163,74,0.15)" },
      { name: "--color-state-success-fg", light: "#16a34a", dark: "#86efac" },
    ],
  },
  {
    label: "State — Warning",
    swatches: [
      { name: "--color-state-warning-bg", light: "#fef9c3", dark: "rgba(202,138,4,0.15)" },
      { name: "--color-state-warning-fg", light: "#ca8a04", dark: "#fde047" },
    ],
  },
];

const LEVEL3_COMPONENT: TokenGroup[] = [
  {
    label: "Post Card",
    swatches: [
      { name: "--post-bg", light: "#ffffff", dark: "#0a0a0a" },
      { name: "--post-border", light: "#e5e5e5", dark: "#262626" },
      { name: "--post-name", light: "#0a0a0a", dark: "#ffffff" },
      { name: "--post-meta", light: "#404040", dark: "#d4d4d4" },
      { name: "--post-body", light: "#404040", dark: "#d4d4d4" },
      { name: "--post-icon", light: "#525252", dark: "#a3a3a3" },
    ],
  },
  {
    label: "Nav",
    swatches: [
      { name: "--nav-bg", light: "#ffffff", dark: "#0a0a0a" },
      { name: "--nav-border", light: "#e5e5e5", dark: "#262626" },
      { name: "--nav-text", light: "#404040", dark: "#d4d4d4" },
      { name: "--nav-text-active", light: "#dc2626", dark: "#dc2626" },
      { name: "--nav-icon-active", light: "#dc2626", dark: "#dc2626" },
    ],
  },
  {
    label: "Badge / Chip",
    swatches: [
      { name: "--badge-bg", light: "#f5f5f5", dark: "#262626" },
      { name: "--badge-text", light: "#404040", dark: "#d4d4d4" },
    ],
  },
  {
    label: "Input",
    swatches: [
      { name: "--input-bg", light: "#f5f5f5", dark: "#262626" },
      { name: "--input-text", light: "#0a0a0a", dark: "#ffffff" },
      { name: "--input-placeholder", light: "#a3a3a3", dark: "#525252" },
      { name: "--input-border", light: "#e5e5e5", dark: "#262626" },
    ],
  },
  {
    label: "Modal / Sheet",
    swatches: [
      { name: "--modal-bg", light: "#ffffff", dark: "#0a0a0a" },
      { name: "--modal-border", light: "#e5e5e5", dark: "#262626" },
    ],
  },
];

function SwatchRow({ name, light, dark }: SwatchDef) {
  return (
    <div
      className="flex items-center gap-3 py-2 border-b border-neutral-100 dark:border-neutral-800 last:border-0"
      data-testid={`ds-swatch-${name.replace(/^--/, "")}`}
    >
      <div className="flex gap-1 flex-shrink-0">
        <div
          className="w-8 h-8 rounded-md border border-neutral-200 shadow-sm"
          style={{ backgroundColor: light }}
          title={`Light: ${light}`}
        />
        <div
          className="w-8 h-8 rounded-md border border-neutral-700 shadow-sm"
          style={{ backgroundColor: dark }}
          title={`Dark: ${dark}`}
        />
      </div>
      <div className="flex-1 min-w-0">
        <code className="text-[11px] font-mono text-neutral-600 dark:text-neutral-400 block">{name}</code>
        <div className="flex gap-2 mt-0.5 flex-wrap">
          <span className="text-[10px] text-neutral-400 dark:text-neutral-500">L: {light}</span>
          <span className="text-[10px] text-neutral-400 dark:text-neutral-500">D: {dark}</span>
        </div>
      </div>
    </div>
  );
}

function ColorRampGroup({ label, swatches }: TokenGroup) {
  return (
    <div className="mb-4">
      <h4 className="text-[12px] font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-2">{label}</h4>
      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden bg-white dark:bg-neutral-950 px-4">
        {swatches.map((s) => (
          <SwatchRow key={s.name} {...s} />
        ))}
      </div>
    </div>
  );
}

function ColorsSection() {
  return (
    <div>
      <SectionTitle id="colors" label="Colors" />

      <div className="mb-4 flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-[11px] text-neutral-500 dark:text-neutral-400">
          <div className="w-5 h-5 rounded bg-neutral-200 border border-neutral-300" />
          <span>Light mode value</span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-neutral-500 dark:text-neutral-400">
          <div className="w-5 h-5 rounded bg-neutral-800 border border-neutral-700" />
          <span>Dark mode value</span>
        </div>
      </div>

      <h3 className="text-[14px] font-bold text-neutral-900 dark:text-white mb-2 mt-5">
        Level 1 — Color Ramps
      </h3>
      <p className="text-[12px] text-neutral-500 dark:text-neutral-400 mb-3">
        Raw palette values. Never change between light/dark. Source of truth for all higher-level tokens.
      </p>
      {LEVEL1_RAMPS.map((group) => (
        <ColorRampGroup key={group.label} {...group} />
      ))}

      <h3 className="text-[14px] font-bold text-neutral-900 dark:text-white mb-2 mt-6">
        Level 2 — Semantic Tokens
      </h3>
      <p className="text-[12px] text-neutral-500 dark:text-neutral-400 mb-3">
        Map palette ramps to intent. One change here propagates to every component using the token.
      </p>
      {LEVEL2_SEMANTIC.map((group) => (
        <ColorRampGroup key={group.label} {...group} />
      ))}

      <h3 className="text-[14px] font-bold text-neutral-900 dark:text-white mb-2 mt-6">
        Level 3 — Component Tokens
      </h3>
      <p className="text-[12px] text-neutral-500 dark:text-neutral-400 mb-3">
        Narrow tokens scoped to specific UI patterns. Extend as new components are built.
      </p>
      {LEVEL3_COMPONENT.map((group) => (
        <ColorRampGroup key={group.label} {...group} />
      ))}
    </div>
  );
}

const SPACING_SCALE = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128];

const RADIUS_TOKENS = [
  { label: "radius-sm", value: "2px", tailwind: "rounded-sm" },
  { label: "radius-md", value: "6px", tailwind: "rounded-md" },
  { label: "radius-lg", value: "8px", tailwind: "rounded-lg" },
  { label: "radius-xl", value: "12px", tailwind: "rounded-xl" },
  { label: "radius-2xl", value: "16px", tailwind: "rounded-2xl" },
  { label: "radius-full", value: "9999px", tailwind: "rounded-full" },
];

function SpacingSection() {
  return (
    <div>
      <SectionTitle id="spacing" label="Spacing & Radius" />

      <h3 className="text-[14px] font-bold text-neutral-900 dark:text-white mb-3">Spacing Scale</h3>
      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden bg-white dark:bg-neutral-950 p-4 space-y-2">
        {SPACING_SCALE.map((px) => (
          <div key={px} className="flex items-center gap-3" data-testid={`ds-spacing-${px}`}>
            <span className="text-[11px] font-mono text-neutral-400 dark:text-neutral-500 w-10 text-right flex-shrink-0">{px}px</span>
            <div
              className="h-5 bg-red-500/20 dark:bg-red-500/30 border border-red-400/40 dark:border-red-400/30 rounded-sm flex-shrink-0"
              style={{ width: `${px}px` }}
            />
            <span className="text-[11px] text-neutral-400 dark:text-neutral-500">
              {px % 4 === 0 ? `${px / 4} × 4px` : ""}
            </span>
          </div>
        ))}
      </div>

      <h3 className="text-[14px] font-bold text-neutral-900 dark:text-white mt-6 mb-3">Border Radius</h3>
      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden bg-white dark:bg-neutral-950 p-4">
        <div className="flex flex-wrap gap-4">
          {RADIUS_TOKENS.map((r) => (
            <div key={r.label} className="flex flex-col items-center gap-2" data-testid={`ds-radius-${r.label}`}>
              <div
                className="w-14 h-14 bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700"
                style={{ borderRadius: r.value }}
              />
              <div className="text-center">
                <code className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 block">{r.label}</code>
                <span className="text-[10px] text-neutral-400 dark:text-neutral-500">{r.value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AspectRatioSection() {
  return (
    <ComponentBlock title="AspectRatio">
      <div className="w-64" data-testid="ds-aspect-ratio-preview">
        <AspectRatio ratio={16 / 9}>
          <div className="w-full h-full rounded-md bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center text-xs text-neutral-500">
            16 / 9
          </div>
        </AspectRatio>
      </div>
      <div className="w-32" data-testid="ds-aspect-ratio-1-1">
        <AspectRatio ratio={1}>
          <div className="w-full h-full rounded-md bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center text-xs text-neutral-500">
            1 / 1
          </div>
        </AspectRatio>
      </div>
    </ComponentBlock>
  );
}

function BreadcrumbSection() {
  return (
    <ComponentBlock title="Breadcrumb">
      <Breadcrumb data-testid="ds-breadcrumb-preview">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Admin</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Design System</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </ComponentBlock>
  );
}

function CalendarSection() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <ComponentBlock title="Calendar">
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-md border"
        data-testid="ds-calendar-preview"
      />
    </ComponentBlock>
  );
}

function CarouselSection() {
  return (
    <ComponentBlock title="Carousel">
      <div className="w-full max-w-xs" data-testid="ds-carousel-preview">
        <Carousel>
          <CarouselContent>
            {[1, 2, 3].map((n) => (
              <CarouselItem key={n}>
                <div className="flex h-28 items-center justify-center rounded-md border bg-neutral-100 dark:bg-neutral-800 text-2xl font-bold text-neutral-500">
                  Slide {n}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious data-testid="ds-carousel-prev" />
          <CarouselNext data-testid="ds-carousel-next" />
        </Carousel>
      </div>
    </ComponentBlock>
  );
}

function CollapsibleSection() {
  const [open, setOpen] = useState(false);

  return (
    <ComponentBlock title="Collapsible">
      <Collapsible open={open} onOpenChange={setOpen} className="w-72 space-y-2" data-testid="ds-collapsible-preview">
        <div className="flex items-center justify-between space-x-4 px-4">
          <h4 className="text-sm font-semibold">Collapsible panel</h4>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm" className="w-9 p-0" data-testid="ds-collapsible-trigger">
              <ChevronsUpDown className="h-4 w-4" />
              <span className="sr-only">Toggle</span>
            </Button>
          </CollapsibleTrigger>
        </div>
        <div className="rounded-md border px-4 py-3 font-mono text-sm">
          Always visible
        </div>
        <CollapsibleContent className="space-y-2">
          <div className="rounded-md border px-4 py-3 font-mono text-sm">Hidden row 1</div>
          <div className="rounded-md border px-4 py-3 font-mono text-sm">Hidden row 2</div>
        </CollapsibleContent>
      </Collapsible>
    </ComponentBlock>
  );
}

function CommandSection() {
  return (
    <ComponentBlock title="Command">
      <div className="w-72 rounded-md border" data-testid="ds-command-preview">
        <Command>
          <CommandInput placeholder="Search..." data-testid="ds-command-input" />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Suggestions">
              <CommandItem data-testid="ds-command-item-calendar">Calendar</CommandItem>
              <CommandItem data-testid="ds-command-item-search">Search</CommandItem>
              <CommandItem data-testid="ds-command-item-settings">Settings</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </div>
    </ComponentBlock>
  );
}

function ContextMenuSection() {
  return (
    <ComponentBlock title="ContextMenu">
      <ContextMenu>
        <ContextMenuTrigger
          className="flex h-24 w-64 items-center justify-center rounded-md border border-dashed text-sm text-neutral-500 dark:text-neutral-400"
          data-testid="ds-context-menu-trigger"
        >
          Right-click here
        </ContextMenuTrigger>
        <ContextMenuContent data-testid="ds-context-menu-content">
          <ContextMenuLabel>Actions</ContextMenuLabel>
          <ContextMenuSeparator />
          <ContextMenuItem data-testid="ds-context-menu-item-edit">Edit</ContextMenuItem>
          <ContextMenuItem data-testid="ds-context-menu-item-copy">Copy</ContextMenuItem>
          <ContextMenuItem data-testid="ds-context-menu-item-delete">Delete</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    </ComponentBlock>
  );
}

function DrawerSection() {
  return (
    <ComponentBlock title="Drawer">
      <Drawer>
        <DrawerTrigger asChild>
          <Button variant="outline" data-testid="ds-drawer-trigger">Open Drawer</Button>
        </DrawerTrigger>
        <DrawerContent data-testid="ds-drawer-content">
          <DrawerHeader>
            <DrawerTitle>Drawer Title</DrawerTitle>
            <DrawerDescription>
              A bottom drawer powered by Vaul.
            </DrawerDescription>
          </DrawerHeader>
          <div className="px-4 pb-2 text-sm text-neutral-600 dark:text-neutral-400">
            Drawer body content goes here.
          </div>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="outline" data-testid="ds-drawer-close">Close</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </ComponentBlock>
  );
}

function HoverCardSection() {
  return (
    <ComponentBlock title="HoverCard">
      <HoverCard>
        <HoverCardTrigger asChild>
          <Button variant="link" data-testid="ds-hover-card-trigger">Hover me</Button>
        </HoverCardTrigger>
        <HoverCardContent data-testid="ds-hover-card-content">
          <div className="flex justify-between space-x-4">
            <div className="space-y-1">
              <h4 className="text-sm font-semibold">@shadcn</h4>
              <p className="text-sm text-muted-foreground">
                The UI component library for React.
              </p>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    </ComponentBlock>
  );
}

function InputOTPSection() {
  const [value, setValue] = useState("");

  return (
    <ComponentBlock title="InputOTP">
      <InputOTP maxLength={6} value={value} onChange={setValue} data-testid="ds-input-otp-preview">
        <InputOTPGroup>
          <InputOTPSlot index={0} data-testid="ds-otp-slot-0" />
          <InputOTPSlot index={1} data-testid="ds-otp-slot-1" />
          <InputOTPSlot index={2} data-testid="ds-otp-slot-2" />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} data-testid="ds-otp-slot-3" />
          <InputOTPSlot index={4} data-testid="ds-otp-slot-4" />
          <InputOTPSlot index={5} data-testid="ds-otp-slot-5" />
        </InputOTPGroup>
      </InputOTP>
    </ComponentBlock>
  );
}

function MenubarSection() {
  return (
    <ComponentBlock title="Menubar">
      <Menubar data-testid="ds-menubar-preview">
        <MenubarMenu>
          <MenubarTrigger data-testid="ds-menubar-file">File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem data-testid="ds-menubar-new">New</MenubarItem>
            <MenubarItem data-testid="ds-menubar-open">Open</MenubarItem>
            <MenubarSeparator />
            <MenubarItem data-testid="ds-menubar-quit">Quit</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger data-testid="ds-menubar-edit">Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem data-testid="ds-menubar-undo">Undo</MenubarItem>
            <MenubarItem data-testid="ds-menubar-redo">Redo</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger data-testid="ds-menubar-view">View</MenubarTrigger>
          <MenubarContent>
            <MenubarItem data-testid="ds-menubar-fullscreen">Fullscreen</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </ComponentBlock>
  );
}

function NavigationMenuSection() {
  return (
    <ComponentBlock title="NavigationMenu">
      <NavigationMenu data-testid="ds-nav-menu-preview">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger data-testid="ds-nav-menu-trigger-getting-started">
              Getting started
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="p-4 w-48">
                <NavigationMenuLink className="block text-sm py-1 hover:text-accent-foreground" href="#" data-testid="ds-nav-menu-link-intro">
                  Introduction
                </NavigationMenuLink>
                <NavigationMenuLink className="block text-sm py-1 hover:text-accent-foreground" href="#" data-testid="ds-nav-menu-link-install">
                  Installation
                </NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger data-testid="ds-nav-menu-trigger-components">
              Components
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="p-4 w-48">
                <NavigationMenuLink className="block text-sm py-1 hover:text-accent-foreground" href="#" data-testid="ds-nav-menu-link-button">
                  Button
                </NavigationMenuLink>
                <NavigationMenuLink className="block text-sm py-1 hover:text-accent-foreground" href="#" data-testid="ds-nav-menu-link-card">
                  Card
                </NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </ComponentBlock>
  );
}

function PaginationSection() {
  const [page, setPage] = useState(2);

  return (
    <ComponentBlock title="Pagination">
      <Pagination data-testid="ds-pagination-preview">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href="#"
              onClick={(e) => { e.preventDefault(); setPage((p) => Math.max(1, p - 1)); }}
              data-testid="ds-pagination-prev"
            />
          </PaginationItem>
          {[1, 2, 3].map((n) => (
            <PaginationItem key={n}>
              <PaginationLink
                href="#"
                isActive={n === page}
                onClick={(e) => { e.preventDefault(); setPage(n); }}
                data-testid={`ds-pagination-link-${n}`}
              >
                {n}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationEllipsis data-testid="ds-pagination-ellipsis" />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext
              href="#"
              onClick={(e) => { e.preventDefault(); setPage((p) => Math.min(10, p + 1)); }}
              data-testid="ds-pagination-next"
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </ComponentBlock>
  );
}

function ResizableSection() {
  return (
    <ComponentBlock title="Resizable">
      <div className="h-32 w-full max-w-md rounded-lg border overflow-hidden" data-testid="ds-resizable-preview">
        <ResizablePanelGroup direction="horizontal">
          <ResizablePanel defaultSize={60}>
            <div className="flex h-full items-center justify-center text-sm text-neutral-500">
              Panel A
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle data-testid="ds-resizable-handle" />
          <ResizablePanel defaultSize={40}>
            <div className="flex h-full items-center justify-center text-sm text-neutral-500">
              Panel B
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </ComponentBlock>
  );
}

function ScrollAreaSection() {
  const items = Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`);

  return (
    <ComponentBlock title="ScrollArea">
      <ScrollArea className="h-36 w-48 rounded-md border" data-testid="ds-scroll-area-preview">
        <div className="p-4 space-y-1">
          {items.map((item) => (
            <p key={item} className="text-sm" data-testid={`ds-scroll-area-item-${item}`}>{item}</p>
          ))}
        </div>
      </ScrollArea>
    </ComponentBlock>
  );
}

function ComponentsSection() {
  return (
    <div>
      <SectionTitle id="components" label="Components" />
      <ButtonSection />
      <BadgeSection />
      <AlertSection />
      <AvatarSection />
      <CardSection />
      <TabsSection />
      <InputSection />
      <TextareaSection />
      <LabelSection />
      <CheckboxSection />
      <RadioGroupSection />
      <SwitchSection />
      <SliderSection />
      <ProgressSection />
      <SkeletonSection />
      <ToggleSection />
      <ToggleGroupSection />
      <SelectSection />
      <AccordionSection />
      <DialogSection />
      <AlertDialogSection />
      <SheetSection />
      <PopoverSection />
      <DropdownMenuSection />
      <TooltipSection />
      <SeparatorSection />
      <TableSection />
      <AspectRatioSection />
      <BreadcrumbSection />
      <CalendarSection />
      <CarouselSection />
      <CollapsibleSection />
      <CommandSection />
      <ContextMenuSection />
      <DrawerSection />
      <HoverCardSection />
      <InputOTPSection />
      <MenubarSection />
      <NavigationMenuSection />
      <PaginationSection />
      <ResizableSection />
      <ScrollAreaSection />
    </div>
  );
}

export function DesignSystem() {
  const [activeSection, setActiveSection] = useState("components");
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));
  const mainRef = useRef<HTMLDivElement>(null);
  const originalDarkRef = useRef(document.documentElement.classList.contains("dark"));

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    return () => {
      if (originalDarkRef.current) {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
    };
  }, [isDark]);

  const scrollTo = (id: string) => {
    setActiveSection(id);
    const el = mainRef.current?.querySelector(`#${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const scrollContainer = mainRef.current;
    if (!scrollContainer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          const topmost = visible.reduce((a, b) =>
            a.boundingClientRect.top < b.boundingClientRect.top ? a : b
          );
          setActiveSection(topmost.target.id);
        }
      },
      { root: scrollContainer, rootMargin: "-10% 0px -60% 0px" }
    );

    SECTIONS.forEach((s) => {
      const el = scrollContainer.querySelector(`#${s.id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <AdminLayout title="Design System">
      <div className="flex gap-0 -mx-4 -my-5">
        <aside
          className="sticky top-14 w-52 flex-shrink-0 h-[calc(100vh-56px)] overflow-y-auto border-r border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 py-5 flex flex-col"
          data-testid="ds-sidebar"
        >
          <p className="px-4 mb-2 text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
            Sections
          </p>
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => scrollTo(s.id)}
              data-testid={`ds-nav-${s.id}`}
              className={`w-full flex items-center gap-2.5 px-4 py-2 text-[13px] font-medium transition-colors text-left ${
                activeSection === s.id
                  ? "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/20"
                  : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800"
              }`}
            >
              <i className={`${s.icon} w-4 text-center text-[12px]`} />
              {s.label}
            </button>
          ))}

          <div className="mt-auto px-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
            <button
              onClick={() => setIsDark((d) => !d)}
              data-testid="ds-theme-toggle"
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[12px] font-medium text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5" />
                  Light mode
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  Dark mode
                </>
              )}
            </button>
          </div>
        </aside>

        <main
          ref={mainRef}
          className="flex-1 min-w-0 overflow-y-auto px-6 py-5 h-[calc(100vh-56px)]"
          data-testid="ds-main"
        >
          <div className="max-w-3xl">
            <ComponentsSection />
            <AppComponentsSection />
            <TypographySection />
            <ColorsSection />
            <SpacingSection />
          </div>
        </main>
      </div>
    </AdminLayout>
  );
}
