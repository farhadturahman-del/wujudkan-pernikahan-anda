"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { CalendarIcon, Check, Gem, Scissors, Users } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { attireData, stylistData } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Attire, Stylist } from "@/lib/types";

const bookingFormSchema = z.object({
  brideName: z.string().min(2, { message: "Nama pengantin wanita harus minimal 2 karakter." }),
  groomName: z.string().min(2, { message: "Nama pengantin pria harus minimal 2 karakter." }),
  weddingDate: z.date({ required_error: "Tanggal pernikahan harus diisi." }),
  selectedAttire: z.array(z.string()).min(1, { message: "Silakan pilih setidaknya satu pakaian." }),
  selectedStylist: z.string().min(1, { message: "Silakan pilih seorang penata rias." }),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

const defaultValues: Partial<BookingFormValues> = {
  brideName: "",
  groomName: "",
  selectedAttire: [],
};

const getImage = (id: string) => PlaceHolderImages.find((img) => img.id === id);

export function BookingForm() {
  const { toast } = useToast();
  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues,
  });
  const [selectedAttire, setSelectedAttire] = useState<string[]>([]);
  const [selectedStylist, setSelectedStylist] = useState<string | null>(null);

  function handleAttireSelect(attireId: string) {
    const newSelection = selectedAttire.includes(attireId)
      ? selectedAttire.filter((id) => id !== attireId)
      : [...selectedAttire, attireId];
    setSelectedAttire(newSelection);
    form.setValue("selectedAttire", newSelection, { shouldValidate: true });
  }

  function handleStylistSelect(stylistId: string) {
    setSelectedStylist(stylistId);
    form.setValue("selectedStylist", stylistId, { shouldValidate: true });
  }

  function onSubmit(data: BookingFormValues) {
    toast({
      title: "Permintaan Pemesanan Terkirim!",
      description: "Kami telah menerima permintaan Anda dan akan segera menghubungi Anda.",
    });
    console.log(data);
  }

  const SectionWrapper = ({ children, className, id }: { children: React.ReactNode; className?: string, id?: string }) => (
    <section id={id} className={cn("py-12 md:py-16 animate-in fade-in-0 duration-1000", className)}>{children}</section>
  );

  const SectionTitle = ({ children, icon }: { children: React.ReactNode; icon: React.ReactNode }) => (
    <div className="flex items-center gap-4 mb-8">
      {icon}
      <h2 className="text-3xl md:text-4xl font-headline font-semibold text-gray-800">{children}</h2>
    </div>
  );

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="container mx-auto px-4">
        
        <SectionWrapper>
          <SectionTitle icon={<Users className="w-10 h-10 text-primary" />}>1. Pasangan Bahagia</SectionTitle>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <FormField
              control={form.control}
              name="brideName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nama Mempelai Wanita</FormLabel>
                  <FormControl>
                    <Input placeholder="cth. Anisa" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="groomName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nama Mempelai Pria</FormLabel>
                  <FormControl>
                    <Input placeholder="cth. Budi" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </SectionWrapper>

        <SectionWrapper>
          <SectionTitle icon={<CalendarIcon className="w-10 h-10 text-primary" />}>2. Tanggal Pernikahan</SectionTitle>
          <div className="max-w-xs mx-auto">
            <FormField
              control={form.control}
              name="weddingDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Tanggal Akad Nikah</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP", { locale: id })
                          ) : (
                            <span>Pilih tanggal</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                        initialFocus
                        locale={id}
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </SectionWrapper>

        <SectionWrapper id="pakaian">
          <SectionTitle icon={<Gem className="w-10 h-10 text-primary" />}>3. Pilih Pakaian Anda</SectionTitle>
          <FormField
              control={form.control}
              name="selectedAttire"
              render={() => (
                <FormItem>
                  <FormMessage className="text-center mb-4"/>
                </FormItem>
              )}
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {attireData.filter(attire => attire.type === 'Tradisional').map((attire: Attire) => {
              const image = getImage(attire.imageId);
              const isSelected = selectedAttire.includes(attire.id);
              return (
                <Card
                  key={attire.id}
                  onClick={() => handleAttireSelect(attire.id)}
                  className={cn(
                    "cursor-pointer transition-all duration-300 overflow-hidden",
                    isSelected ? "ring-2 ring-primary shadow-2xl scale-105" : "hover:shadow-xl hover:scale-105"
                  )}
                >
                  <div className="relative">
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        data-ai-hint={image.imageHint}
                        width={600}
                        height={800}
                        className="object-cover w-full h-96"
                      />
                    )}
                    {isSelected && (
                      <div className="absolute top-4 right-4 bg-primary text-primary-foreground rounded-full p-2">
                        <Check className="w-5 h-5" />
                      </div>
                    )}
                  </div>
                  <CardHeader>
                    <CardTitle className="font-headline text-xl">{attire.name}</CardTitle>
                    <p className="text-muted-foreground pt-1">Pakaian {attire.type}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg font-semibold">Rp{attire.price.toLocaleString('id-ID')}/hari</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </SectionWrapper>

        <SectionWrapper id="penata-rias">
          <SectionTitle icon={<Scissors className="w-10 h-10 text-primary" />}>4. Pilih Penata Rias</SectionTitle>
           <FormField
              control={form.control}
              name="selectedStylist"
              render={() => (
                <FormItem>
                  <FormMessage className="text-center mb-4"/>
                </FormItem>
              )}
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {stylistData.map((stylist: Stylist) => {
              const image = getImage(stylist.imageId);
              const isSelected = selectedStylist === stylist.id;
              return (
                <Card
                  key={stylist.id}
                  onClick={() => handleStylistSelect(stylist.id)}
                  className={cn(
                    "cursor-pointer transition-all duration-300 text-center flex flex-col items-center p-4",
                    isSelected ? "ring-2 ring-primary shadow-2xl scale-105" : "hover:shadow-xl hover:scale-105"
                  )}
                >
                  <div className="relative">
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        data-ai-hint={image.imageHint}
                        width={150}
                        height={150}
                        className="rounded-full object-cover w-36 h-36 border-4 border-background"
                      />
                    )}
                    {isSelected && (
                      <div className="absolute top-1 right-1 bg-primary text-primary-foreground rounded-full p-2">
                        <Check className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  <CardHeader className="p-4">
                    <CardTitle className="font-headline text-2xl">{stylist.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <p className="text-sm text-muted-foreground">{stylist.specialty}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </SectionWrapper>

        <SectionWrapper className="text-center">
            <Button type="submit" size="lg" className="font-headline text-lg tracking-wider">
              Kirim Permintaan Pemesanan
            </Button>
            <FormDescription className="mt-4">
              Anggota tim kami akan menghubungi Anda untuk mengonfirmasi detail dan pembayaran.
            </FormDescription>
        </SectionWrapper>
      </form>
    </Form>
  );
}
