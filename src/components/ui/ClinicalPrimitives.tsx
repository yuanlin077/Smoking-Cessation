import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Info,
  ShieldAlert,
} from 'lucide-react';
import { Citation } from '../../types/clinical';

export function ModuleHeader({
  moduleNum,
  title,
  subtitle,
  authority,
  children,
}: {
  moduleNum: string;
  title: string;
  subtitle?: string;
  authority: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="border-b border-[#E2E8F0] pb-6 mb-8">
      <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] mb-2">
        <span className="font-mono tabular-nums font-medium text-[#0B5E9E]">
          Module {moduleNum}
        </span>
        <span aria-hidden="true">·</span>
        <span>{authority}</span>
      </div>
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div className="max-w-3xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 text-[15px] leading-relaxed text-[#475569]">{subtitle}</p>
          )}
        </div>
        {children && <div className="shrink-0 flex items-center gap-2">{children}</div>}
      </div>
    </div>
  );
}

export function Callout({
  tone,
  title,
  children,
  className = '',
}: {
  tone: 'info' | 'ok' | 'warn' | 'danger';
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  const styles = {
    info: {
      wrap: 'bg-[#EFF6FC] border-[#C5DEF2] text-[#0C3E66]',
      iconColor: 'text-[#0B5E9E]',
      Icon: Info,
      label: 'Clinical Note',
    },
    ok: {
      wrap: 'bg-[#ECF7F2] border-[#B6E1CE] text-[#0B4A35]',
      iconColor: 'text-[#0F7652]',
      Icon: CheckCircle2,
      label: 'Recommended Action',
    },
    warn: {
      wrap: 'bg-[#FEF8EC] border-[#F5D597] text-[#6E3406]',
      iconColor: 'text-[#B45309]',
      Icon: AlertTriangle,
      label: 'Precaution',
    },
    danger: {
      wrap: 'bg-[#FEF3F2] border-[#F7C7C3] text-[#7A1912]',
      iconColor: 'text-[#B42318]',
      Icon: ShieldAlert,
      label: 'Referral / Urgent Warning',
    },
  }[tone];

  const Icon = styles.Icon;

  return (
    <div className={`border rounded-xl p-4 sm:p-5 ${styles.wrap} ${className}`}>
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${styles.iconColor}`} aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-snug mb-1">{title}</p>
          <div className="text-sm leading-relaxed opacity-95">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function GuidelineCitationLine({ citation }: { citation: Citation }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B] pt-3 mt-3 border-t border-[#E2E8F0]">
      <span className="font-semibold text-[#334155]">{citation.source}</span>
      <span aria-hidden="true">·</span>
      <span>{citation.detail}</span>
      {citation.pageRef && (
        <>
          <span aria-hidden="true">·</span>
          <span className={`font-mono ${citation.needsVerification ? 'text-[#B45309]' : ''}`}>
            {citation.pageRef}
          </span>
        </>
      )}
    </div>
  );
}

export function ExpandableSection({
  title,
  meta,
  defaultOpen = false,
  tone = 'neutral',
  children,
}: {
  title: string;
  meta?: string;
  defaultOpen?: boolean;
  tone?: 'neutral' | 'info' | 'ok' | 'warn' | 'danger';
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const borderClass = {
    neutral: 'border-[#E2E8F0]',
    info: 'border-[#C5DEF2]',
    ok: 'border-[#B6E1CE]',
    warn: 'border-[#F5D597]',
    danger: 'border-[#F7C7C3]',
  }[tone];

  return (
    <div className={`bg-white border ${borderClass} rounded-xl overflow-hidden`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer"
      >
        <div className="min-w-0">
          <p className="text-[15px] font-semibold text-[#0F172A]">{title}</p>
          {meta && <p className="text-xs text-[#64748B] mt-0.5">{meta}</p>}
        </div>
        <ChevronDown
          className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div className="px-5 pb-5 pt-2 border-t border-[#F1F5F9] panel-enter">
          {children}
        </div>
      )}
    </div>
  );
}

export function FieldLabel({
  htmlFor,
  label,
  hint,
}: {
  htmlFor?: string;
  label: string;
  hint?: string;
}) {
  return (
    <div className="mb-1.5">
      <label htmlFor={htmlFor} className="block text-sm font-medium text-[#1E293B]">
        {label}
      </label>
      {hint && <p className="text-xs text-[#64748B] mt-0.5">{hint}</p>}
    </div>
  );
}
