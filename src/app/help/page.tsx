"use client";

import { useState } from "react";
import {
  Search,
  HelpCircle,
  MessageCircle,
  BookOpen,
  Settings,
  User,
  Shield,
  CreditCard,
  Link,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const helpCategories = [
  {
    title: "Getting Started",
    description: "Learn the basics of using our platform",
    icon: BookOpen,
    color: "bg-blue-500",
    items: [
      "How to create your first prayer",
      "Understanding the dashboard",
      "Setting up your profile",
      "Navigating the interface",
    ],
  },
  {
    title: "Account & Profile",
    description: "Manage your account settings and profile",
    icon: User,
    color: "bg-green-500",
    items: [
      "Updating profile information",
      "Changing password",
      "Privacy settings",
      "Account verification",
    ],
  },
  {
    title: "Prayer Features",
    description: "Master all prayer-related functionality",
    icon: MessageCircle,
    color: "bg-purple-500",
    items: [
      "Creating and editing prayers",
      "Prayer categories",
      "Sharing prayers",
      "Prayer analytics",
    ],
  },
  {
    title: "Privacy & Security",
    description: "Keep your data safe and secure",
    icon: Shield,
    color: "bg-red-500",
    items: [
      "Data protection",
      "Privacy controls",
      "Security features",
      "Two-factor authentication",
    ],
  },
];

const faqs = [
  {
    question: "How do I create my first prayer?",
    answer:
      "To create your first prayer, click the &apos;Create Prayer&apos; button on the dashboard. You can then write your prayer, choose a category, and decide whether to make it public or private. You can also add images or audio to enhance your prayer.",
  },
  {
    question: "Can I edit a prayer after posting it?",
    answer:
      "Yes, you can edit your prayers at any time. Simply go to your prayer, click the edit button, make your changes, and save. Note that editing is only available for prayers you've created.",
  },
  {
    question: "How do I make my prayers private?",
    answer:
      "When creating or editing a prayer, you&apos;ll see a privacy toggle. Set it to &apos;Private&apos; to ensure only you can see it. You can change this setting at any time.",
  },
  {
    question: "What are prayer categories?",
    answer:
      "Prayer categories help organize your prayers by type (e.g., Gratitude, Healing, Guidance, etc.). You can create custom categories or use the default ones provided. Categories help you and others find relevant prayers.",
  },
  {
    question: "How do I report inappropriate content?",
    answer:
      "If you encounter inappropriate content, click the three-dot menu on the prayer and select &apos;Report&apos;. Our moderation team will review the report and take appropriate action. You can also contact support directly.",
  },
  {
    question: "Can I delete my account?",
    answer:
      "Yes, you can delete your account in the settings page. Please note that this action is irreversible and will permanently remove all your data, including prayers, comments, and profile information.",
  },
];

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFAQs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto max-w-6xl px-4 py-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">Help Center</h1>
          <p className="mx-auto max-w-2xl text-xl text-gray-600">
            Find answers to your questions and learn how to make the most of our
            prayer platform
          </p>
        </div>

        {/* Search Bar */}
        <div className="mx-auto mb-12 max-w-2xl">
          <div className="relative">
            <Search className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
            <Input
              type="text"
              placeholder="Search for help topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-2 border-gray-200 py-3 pr-4 pl-10 text-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
          </div>
        </div>

        {/* Help Categories */}
        <div className="mb-16">
          <h2 className="mb-6 text-center text-2xl font-semibold text-gray-900">
            Help Categories
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {helpCategories.map((category, index) => (
              <Card
                key={index}
                className="cursor-pointer transition-shadow duration-200 hover:shadow-lg"
              >
                <CardHeader className="pb-3 text-center">
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center ${category.color} mb-3 rounded-full`}
                  >
                    <category.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">{category.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {category.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="space-y-2 text-sm text-gray-600">
                    {category.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start">
                        <div className="mt-2 mr-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-400"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Separator className="my-16" />

        <p className="text-center text-gray-600">Looking for something else?</p>
        <p>Visit Business Help Center</p>
        <p>
          <Link href="/help/biz">Contact us</Link>
        </p>

        <Separator className="my-16" />

        {/* FAQ Section */}
        <div className="mb-16">
          <div className="mb-8 text-center">
            <h2 className="mb-2 text-2xl font-semibold text-gray-900">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600">
              Find quick answers to common questions
            </p>
          </div>

          <div className="mx-auto max-w-4xl">
            <Accordion type="single" collapsible className="space-y-4">
              {filteredFAQs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="rounded-lg border px-6"
                >
                  <AccordionTrigger className="py-4 text-left hover:no-underline">
                    <span className="font-medium text-gray-900">
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    <p className="leading-relaxed text-gray-600">
                      {faq.answer}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>

        {/* Contact Support */}
        <div className="rounded-2xl bg-white p-8 text-center shadow-lg">
          <div className="mx-auto max-w-2xl">
            <h3 className="mb-3 text-2xl font-semibold text-gray-900">
              Still Need Help?
            </h3>
            <p className="mb-6 text-gray-600">
              Can&apos;t find what you&apos;re looking for? Our support team is
              here to help you.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Contact us
              </Button>
              <Button size="lg" variant="outline">
                Send feedback
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-16 text-center">
          <h3 className="mb-4 text-lg font-medium text-gray-900">
            Quick Links
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            <Badge
              variant="secondary"
              className="cursor-pointer px-4 py-2 hover:bg-gray-200"
            >
              Terms of Service
            </Badge>
            <Badge
              variant="secondary"
              className="cursor-pointer px-4 py-2 hover:bg-gray-200"
            >
              Privacy Policy
            </Badge>
            <Badge
              variant="secondary"
              className="cursor-pointer px-4 py-2 hover:bg-gray-200"
            >
              Community Guidelines
            </Badge>
            <Badge
              variant="secondary"
              className="cursor-pointer px-4 py-2 hover:bg-gray-200"
            >
              API Documentation
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
}
