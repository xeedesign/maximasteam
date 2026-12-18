import {
  Activity,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Cog,
  Cpu,
  Droplets,
  Factory,
  Flame,
  FlaskConical,
  Gauge,
  Layers,
  Package,
  Pill,
  Recycle,
  ScrollText,
  Settings,
  ShieldCheck,
  Sprout,
  Trees,
  Utensils,
  Wrench,
} from 'lucide-react';

export function PillarIcon({id, className = 'w-8 h-8'}: {id: string; className?: string}) {
  switch (id) {
    case 'boiler-house':
      return <Flame className={className} strokeWidth={1.6} />;
    case 'steam-distribution':
      return <Gauge className={className} strokeWidth={1.6} />;
    case 'steam-trapping':
      return <Droplets className={className} strokeWidth={1.6} />;
    case 'process-control':
      return <Settings className={className} strokeWidth={1.6} />;
    case 'condensate-recovery':
      return <Recycle className={className} strokeWidth={1.6} />;
    case 'services-audits':
    default:
      return <ClipboardCheck className={className} strokeWidth={1.6} />;
  }
}

export function ServiceIcon({id, className = 'w-9 h-9'}: {id: string; className?: string}) {
  switch (id) {
    case 'steam-system-design':
      return <Cog className={className} strokeWidth={1.6} />;
    case 'process-automation':
      return <Cpu className={className} strokeWidth={1.6} />;
    case 'steam-audits':
      return <Activity className={className} strokeWidth={1.6} />;
    case 'annual-maintenance':
    default:
      return <Wrench className={className} strokeWidth={1.6} />;
  }
}

export function IndustryIcon({id, className = 'w-7 h-7'}: {id: string; className?: string}) {
  switch (id) {
    case 'pharmaceuticals':
      return <Pill className={className} strokeWidth={1.6} />;
    case 'paper':
      return <ScrollText className={className} strokeWidth={1.6} />;
    case 'chemicals':
      return <FlaskConical className={className} strokeWidth={1.6} />;
    case 'rice-mill':
      return <Sprout className={className} strokeWidth={1.6} />;
    case 'beverages':
      return <Droplets className={className} strokeWidth={1.6} />;
    case 'tyre-rubber':
      return <Settings className={className} strokeWidth={1.6} />;
    case 'food-dairy':
      return <Utensils className={className} strokeWidth={1.6} />;
    case 'textile':
      return <Layers className={className} strokeWidth={1.6} />;
    case 'packaging':
      return <Package className={className} strokeWidth={1.6} />;
    case 'plywood':
      return <Trees className={className} strokeWidth={1.6} />;
    case 'solvent-extraction':
      return <ShieldCheck className={className} strokeWidth={1.6} />;
    case 'refinery':
    default:
      return <Factory className={className} strokeWidth={1.6} />;
  }
}

export {Award, CheckCircle2};
