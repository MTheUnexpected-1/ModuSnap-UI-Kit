import React, { useEffect, useState } from 'react';
import { BookOpen, ExternalLink, Github, MessageCircleQuestion, Sparkles, X } from 'lucide-react';

interface HelpSupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ReleaseItem = {
  name: string;
  publishedAt: string;
  url: string;
};

const LINKS = [
  { label: 'Help & Support', href: 'https://github.com/comfyanonymous/ComfyUI/issues', icon: MessageCircleQuestion },
  { label: 'Docs', href: 'https://docs.comfy.org/', icon: BookOpen },
  { label: 'Discord', href: 'https://discord.gg/comfyorg', icon: MessageCircleQuestion },
  { label: 'Github', href: 'https://github.com/comfyanonymous/ComfyUI', icon: Github },
];

export default function HelpSupportModal({ isOpen, onClose }: HelpSupportModalProps) {
  const [releases, setReleases] = useState<ReleaseItem[]>([]);

  useEffect(() => {
    if (!isOpen) return;
    const load = async () => {
      try {
        const res = await fetch('https://api.github.com/repos/comfyanonymous/ComfyUI/releases?per_page=5', { cache: 'no-store' });
        if (!res.ok) return;
        const payload = await res.json();
        const next = (Array.isArray(payload) ? payload : []).slice(0, 5).map((row: any) => ({
          name: String(row?.name || row?.tag_name || 'Release'),
          publishedAt: String(row?.published_at || ''),
          url: String(row?.html_url || 'https://github.com/comfyanonymous/ComfyUI/releases'),
        }));
        setReleases(next);
      } catch {
        setReleases([]);
      }
    };
    load();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 backdrop-blur-md p-8">
      <div className="w-[520px] max-w-full bg-[#0d0d10] border border-white/10 rounded-2xl shadow-[0_0_60px_rgba(0,0,0,0.7)] overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-white/[0.02]">
          <h2 className="text-xl font-semibold text-white">Help & Support</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-3">
          {LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-4 py-3 hover:bg-white/5 transition-colors"
              >
                <span className="flex items-center text-gray-100">
                  <Icon className="w-4 h-4 mr-3 text-blue-300" />
                  {item.label}
                </span>
                <ExternalLink className="w-4 h-4 text-blue-400" />
              </a>
            );
          })}

          <div className="pt-3 border-t border-white/10">
            <div className="text-sm text-gray-400 uppercase tracking-wider mb-2">What&apos;s New</div>
            <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
              {releases.length === 0 ? (
                <div className="text-sm text-gray-500">Release feed unavailable right now.</div>
              ) : (
                releases.map((release) => (
                  <a
                    key={release.url}
                    href={release.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-lg border border-white/10 bg-black/20 p-3 hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-center text-white text-sm">
                      <Sparkles className="w-3.5 h-3.5 mr-2 text-blue-300" />
                      {release.name}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {release.publishedAt ? new Date(release.publishedAt).toLocaleDateString() : 'Unknown date'}
                    </div>
                  </a>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
