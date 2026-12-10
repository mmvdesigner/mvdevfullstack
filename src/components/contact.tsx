'use client'

import React, { useState, useRef } from 'react'
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { useToast } from '@/hooks/use-toast';
import { portfolioData } from '@/data/portfolio';

export default function Contact() {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [isFormSubmitting, setIsFormSubmitting] = useState(false)
  const [formSuccess, setFormSuccess] = useState(false)
  const { title, description, whatsapp, form: formData, info, tip } = portfolioData.contact;

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setIsFormSubmitting(true);

    if (!process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || !process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || !process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY) {
      toast({
        title: "Formulário indisponível no momento",
        description: "Me chama no WhatsApp que eu respondo por lá na hora.",
        variant: "destructive",
      });
      setIsFormSubmitting(false);
      return;
    }

    if(formRef.current) {
        import('@emailjs/browser').then((emailjs) => {
            emailjs.default.sendForm(
                process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
                process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
                formRef.current!,
                process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
            )
            .then(() => {
                setFormSuccess(true);
                setIsFormSubmitting(false);
                if (formRef.current) {
                    formRef.current.reset();
                }
            }, (error) => {
                console.log('FAILED...', error.text);
                toast({
                    title: "Falha no envio",
                    description: "Ocorreu um erro ao enviar. Tenta pelo WhatsApp, que é o caminho mais rápido.",
                    variant: "destructive",
                });
                setIsFormSubmitting(false);
            });
        }).catch((err) => {
            console.error("Failed to load emailjs", err);
            setIsFormSubmitting(false);
        });
    }
  };

  return (
    <section id="contato" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">{description}</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="flex flex-col gap-8">
            <div className="bg-emerald-500/10 border border-emerald-500/25 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                <MessageCircle className="text-emerald-400" />
                {whatsapp.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">{whatsapp.description}</p>
              <a
                href={whatsapp.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-medium py-3 px-6 rounded-lg transition-all hover:scale-[1.02] w-full sm:w-auto"
              >
                <MessageCircle size={20} />
                {whatsapp.buttonText}
              </a>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-5">{info.title}</h3>
              <div className="space-y-5">
                <a href={whatsapp.link} target="_blank" rel="noopener noreferrer" className="flex items-center text-muted-foreground hover:text-primary transition-colors">
                  <div className="bg-secondary p-3 rounded-lg mr-4"><Phone size={20} className='text-foreground' /></div>
                  <div>
                    <span className='text-foreground font-semibold block'>{info.phone.label}</span>
                    <span>{info.phone.number}</span>
                  </div>
                </a>
                <a href={`mailto:${info.email.address}`} className="flex items-center text-muted-foreground hover:text-primary transition-colors">
                  <div className="bg-secondary p-3 rounded-lg mr-4"><Mail size={20} className='text-foreground' /></div>
                  <div>
                    <span className='text-foreground font-semibold block'>{info.email.label}</span>
                    <span>{info.email.address}</span>
                  </div>
                </a>
                <div className="flex items-center text-muted-foreground">
                  <div className="bg-secondary p-3 rounded-lg mr-4"><MapPin size={20} className='text-foreground' /></div>
                  <div>
                    <span className='text-foreground font-semibold block'>{info.location.label}</span>
                    <span>{info.location.value}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-secondary/40 rounded-xl border border-border">
              <h4 className="font-semibold text-foreground mb-2">{tip.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{tip.description}</p>
            </div>
          </div>

          <div className="bg-secondary/20 rounded-xl p-6 border border-border">
            <h3 className="text-lg font-bold mb-1">Prefere escrever por aqui?</h3>
            <p className="text-sm text-muted-foreground mb-6">Preenche rapidinho que eu retorno com a demonstração do seu segmento.</p>
            {formSuccess ? (
              <div className="text-center py-12 flex flex-col items-center justify-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 mb-6">
                   <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-400"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
                </div>
                <h3 className="text-2xl font-bold mb-2">{formData.success.title}</h3>
                <p className="text-muted-foreground">{formData.success.message}</p>
              </div>
            ) : (
              <form ref={formRef} onSubmit={sendEmail} className="space-y-5">
                {formData.fields.map((field) => (
                  <div key={field.name}>
                    <label htmlFor={field.name} className="block text-sm font-medium text-muted-foreground mb-2">
                      {field.label}
                    </label>
                    {field.type === 'textarea' ? (
                      <Textarea id={field.name} name={field.name} required rows={4} placeholder={field.placeholder} />
                    ) : (
                      <Input type={field.type} id={field.name} name={field.name} required placeholder={field.placeholder} />
                    )}
                  </div>
                ))}
                <Button type="submit" disabled={isFormSubmitting} className="w-full bg-gradient-to-r from-blue-500 to-primary text-white font-medium">
                  {isFormSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>{formData.submitButtonText}</>
                  )}
                </Button>
                <p className="text-xs text-muted-foreground text-center">{formData.privacyNote}</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
