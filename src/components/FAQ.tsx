import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import Magnet from './ui/Magnet';

export const FAQ = () => {
  return (
    <section id="faq" className="py-32 px-6 bg-zinc-950 border-t border-white/5">
      <div className="mx-auto w-full max-w-3xl space-y-7">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black mb-4 italic uppercase tracking-tighter">Frequently Asked Questions</h2>
          <p className="text-zinc-500 font-bold uppercase tracking-[0.2em] text-xs">
            Everything you need to know about the Kensei Genesis.
          </p>
        </div>
        
        <Accordion
          type="single"
          collapsible
          className="bg-zinc-900/30 w-full -space-y-px rounded-sm border border-white/5"
          defaultValue="item-1"
        >
          {questions.map((item) => (
            <AccordionItem
              value={item.id}
              key={item.id}
              className="relative border-x first:rounded-t-sm first:border-t last:rounded-b-sm last:border-b border-white/5"
            >
              <AccordionTrigger className="px-6 py-6 text-[15px] font-black uppercase italic tracking-tight leading-6 hover:no-underline hover:bg-zinc-900/50 transition-colors">
                {item.title}
              </AccordionTrigger>
              <AccordionContent className="text-zinc-400 pb-6 px-6 text-sm leading-relaxed">
                {item.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        
        <div className="mt-16 text-center">
          <div className="text-zinc-500 text-sm italic">
            Still have questions? Join our{' '}
            <Magnet padding={10} magnetStrength={5} wrapperClassName="inline-block align-baseline">
              <a href="#" className="text-red-600 font-bold hover:underline">
                Discord community
              </a>
            </Magnet>
            {' '}— samurai support is 24/7.
          </div>
        </div>
      </div>
    </section>
  );
};

const questions = [
  {
    id: 'item-1',
    title: 'How many Kensei exist?',
    content:
      'Exactly 600 Genesis warriors — the supply is fixed forever. No more will ever be minted in this collection.',
  },
  {
    id: 'item-2',
    title: 'Which blockchain is this on?',
    content:
      'Kensei is built on the Ethereum blockchain, ensuring maximum security, liquidity, and compatibility with major marketplaces.',
  },
  {
    id: 'item-3',
    title: 'What do I actually get when I mint?',
    content:
      'You receive a high-resolution digital artifact, full commercial rights to your specific Kensei, and immediate access to the Kensei Clan utility ecosystem including staking, game avatars, and exclusive drops.',
  },
  {
    id: 'item-4',
    title: 'Can rarity change after mint?',
    content:
      'Base traits and rarity are permanent and recorded on-chain. However, certain "Evolution Events" may allow holders to unlock additional visual layers or metadata enhancements through community participation.',
  },
  {
    id: 'item-5',
    title: 'How do I mint a Kensei?',
    content:
      'Connect your Ethereum wallet (MetaMask, WalletConnect, etc.) to our official site during the mint window. Select your desired amount and confirm the transaction. Whitelist holders get priority access.',
  },
  {
    id: 'item-6',
    title: 'What is the utility roadmap?',
    content:
      'Our roadmap includes the launch of the KENSEI token, 3D avatar files for metaverse integration, a tactical card game, and exclusive physical merchandise for holders.',
  },
  {
    id: 'item-7',
    title: 'How can I get support?',
    content:
      'Our dedicated support team and community moderators are available 24/7 in our Discord server. We also provide detailed documentation for all technical integrations.',
  },
];
