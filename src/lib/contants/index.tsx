import {
  Activity,
  Cloud,
  Database,
  FileCheck,
  Globe,
  Lock,
  Server,
  Shield,
  TrendingUp,
  Zap,
} from "lucide-react";
import { NavItemsType } from "../types";

export const navItems: NavItemsType[] = [
  { page: "/", label: "Home" },
  { page: "/about", label: "About Us" },
  { page: "/services", label: "Services" },
  { page: "/contact", label: "Contact" },
];

export const stats = [
  {
    value: "500+",
    label: "Clients Protected",
    icon: <Shield className="w-6 h-6" />,
  },
  {
    value: "99.9%",
    label: "Uptime Guaranteed",
    icon: <Activity className="w-6 h-6" />,
  },
  {
    value: "24/7",
    label: "Security Monitoring",
    icon: <Globe className="w-6 h-6" />,
  },
  {
    value: "15+",
    label: "Years Experience",
    icon: <TrendingUp className="w-6 h-6" />,
  },
];

export const technologies = [
  { name: "Cloud Security", icon: <Cloud className="w-12 h-12" /> },
  { name: "Infrastructure", icon: <Server className="w-12 h-12" /> },
  { name: "Data Protection", icon: <Database className="w-12 h-12" /> },
  { name: "Network Security", icon: <Globe className="w-12 h-12" /> },
];

export const features = [
  {
    icon: <Lock className="w-8 h-8" />,
    title: "Advanced Security",
    description:
      "State-of-the-art protection against evolving cyber threats with AI-powered threat detection",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop",
  },
  {
    icon: <FileCheck className="w-8 h-8" />,
    title: "Compliance Ready",
    description:
      "Meet HIPAA, SOC 2, GDPR, and ISO 27001 requirements with confidence",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop",
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Innovation Driven",
    description:
      "Turn security into a competitive advantage with cutting-edge solutions",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop",
  },
];
