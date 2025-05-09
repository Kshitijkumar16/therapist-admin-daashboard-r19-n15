"use client";
import { cn } from "@/lib/utils";
import { createWorkshopFormSchema } from "@/validators/workshop-schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarIcon, Loader } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormMessage } from "../ui/form";
import { FormInput } from "../ui/form-input";
import { Textarea } from "../ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { format } from "date-fns";
import { Calendar } from "../ui/calendar";
import { useCreateWorkshop } from "@/mutations/workshops/use-create-workshop";

const CreateWorkshop = () => {
	const { mutate: createWorkshop, isPending: creating } = useCreateWorkshop();

	const form = useForm({
		resolver: zodResolver(createWorkshopFormSchema),
		defaultValues: {
			workshop_name: "",
			workshop_nickname: "",
			workshop_address: "street",
			workshop_description: "",
			workshop_start_date: "",
			workshop_end_date: "",
			workshop_subtitle: "",
			workshop_fee: "",
			total_seats: "",
			address_link: "",
		},
	});

	const [moneyType, setMoneyType] = useState<"free" | "paid">("free");

	const handleSubmit = () => {
		createWorkshop(
			{ json: { form: form.getValues(), moneyType: moneyType } },
			{
				onSuccess: () => {
					queryClient.invalidateQueries({ queryKey: ["active-workshops"] });
				},
			}
		);
	};

	return (
		<div className='rounded-[24px] dc-content-div bg-zinc-950 min-h-screen'>
			{/* heading */}
			<div className='flex flex-col'>
				<p className='text-[40px] text-white font-mona '>Create new workshop</p>
				<p className='s-text'>
					Here you can fill the details and create a new workshop.
				</p>
			</div>

			<Form {...form}>
				<form onSubmit={form.handleSubmit(handleSubmit)}>
					<div>
						<div className='mt-16 pb-3 border-b border-b-zinc-800 w-full'>
							<p className={cn("b-text text-white")}>Basic details</p>
						</div>

						<div className='mt-7'>
							<div className='flex justify-between gap-16'>
								<FormField
									control={form.control}
									name='workshop_name'
									render={({ field }) => (
										<div className='w-full'>
											<p className='s-text'>
												Workshop name{" "}
												<span className='leading-none text-[24px] text-zinc-600'>
													*
												</span>
											</p>
											<FormInput
												id='workshop_name'
												{...field}
												autoComplete='off'
												placeholder='Couples therapy workshop'
												value={field.value}
												className='mt-2'
											/>
											<FormMessage className='mt-3' />
										</div>
									)}
								/>
								<FormField
									control={form.control}
									name='workshop_subtitle'
									render={({ field }) => (
										<div className='w-full'>
											<p className='s-text'>
												Workshop subtitle{" "}
												<span className='leading-none text-[24px] text-transparent select-none'>
													*
												</span>
											</p>
											<FormInput
												id='workshop_name'
												{...field}
												autoComplete='off'
												placeholder='Learn how to ...'
												value={field.value}
												className='mt-2'
											/>
										</div>
									)}
								/>
							</div>

							<div className='mt-8'>
								<p className='s-text'>Workshop description </p>
								<Textarea
									className='mt-3 text-white bg-transparent min-h-[120px] px-3 py-2 leading-normal border border-zinc-800 placeholder:text-zinc-800 rounded-[8px]'
									placeholder='A workshop for ...'
								/>
							</div>
						</div>

						<div className='mt-20 pb-3 border-b border-b-zinc-800 w-full'>
							<p className={cn("b-text text-white")}>Time and location</p>
						</div>

						<div className='mt-7'>
							<div className='flex justify-between gap-16'>
								<FormField
									control={form.control}
									name='workshop_start_date'
									render={({ field }) => (
										<div className=''>
											<p className='s-text'>
												Start date{" "}
												<span className='leading-none text-[24px] text-zinc-600'>
													*
												</span>
											</p>
											<Popover>
												<PopoverTrigger asChild>
													<FormControl>
														<Button
															className={cn(
																"w-[240px] rounded-full px-5 mt-3 text-left font-normal min-w-[252px]",
																!field.value && "text-zinc-700 border-zinc-800"
															)}
														>
															{field.value ? (
																<span className='text-white'>
																	{format(field.value, "PPP")}
																</span>
															) : (
																<span>Pick a date</span>
															)}
															<CalendarIcon
																className={cn(
																	"ml-auto h-4 w-4 ",
																	field.value ? "text-white" : "text-zinc-700"
																)}
															/>
														</Button>
													</FormControl>
												</PopoverTrigger>
												<PopoverContent
													className='w-auto rounded-[8px] border-zinc-800 p-0'
													align='start'
												>
													<Calendar
														mode='single'
														// @ts-ignore
														selected={field.value}
														onSelect={field.onChange}
														initialFocus
													/>
												</PopoverContent>
											</Popover>

											<FormMessage className='mt-3' />
										</div>
									)}
								/>
								<FormField
									control={form.control}
									name='workshop_end_date'
									render={({ field }) => (
										<div className='w-full'>
											<p className='s-text'>
												End date{" "}
												<span className='leading-none text-[24px] text-zinc-600'>
													*
												</span>
											</p>
											<Popover>
												<PopoverTrigger asChild>
													<FormControl>
														<Button
															className={cn(
																"w-[240px] px-5 rounded-full mt-3 text-left font-normal min-w-[252px]",
																!field.value && "text-zinc-700 border-zinc-800"
															)}
														>
															{field.value ? (
																<span className='text-white'>
																	{format(field.value, "PPP")}
																</span>
															) : (
																<span>Pick a date</span>
															)}
															<CalendarIcon
																className={cn(
																	"ml-auto h-4 w-4 ",
																	field.value ? "text-white" : "text-zinc-700"
																)}
															/>
														</Button>
													</FormControl>
												</PopoverTrigger>
												<PopoverContent
													className='w-auto rounded-[8px] border-zinc-800 p-0'
													align='start'
												>
													<Calendar
														mode='single'
														// @ts-ignore
														selected={field.value}
														onSelect={field.onChange}
														initialFocus
													/>
												</PopoverContent>
											</Popover>

											<FormMessage className='mt-3' />
										</div>
									)}
								/>
							</div>

							<div className='mt-8'>
								<p className='s-text'>Workshop address</p>
								<Textarea
									className='mt-3 text-white bg-transparent min-h-[120px] px-3 py-2 leading-normal border border-zinc-800 placeholder:text-zinc-800 rounded-[8px]'
									placeholder='Baker street, 123, nagpur'
								/>
							</div>
							<div className='mt-7 flex justify-between gap-16'>
								<FormField
									control={form.control}
									name='address_link'
									render={({ field }) => (
										<div className='w-full'>
											<p className='s-text'>
												Google maps link{" "}
												<span className='leading-none text-[24px] text-transparent select-none'>
													*
												</span>
											</p>
											<FormInput
												id='address_link'
												{...field}
												autoComplete='off'
												placeholder='https://maps.google.com'
												value={field.value}
												className='mt-3'
											/>
										</div>
									)}
								/>
							</div>
						</div>

						<div className='mt-20 pb-3 border-b border-b-zinc-800 w-full'>
							<p className={cn("b-text text-white")}>Enrollment details</p>
						</div>

						<div className='mt-7 flex justify-between gap-16'>
							<div className='w-full'>
								<p className='s-text'>
									Fee type
									<span className='leading-none text-[24px] text-zinc-600 select-none'>
										*
									</span>
								</p>
								<div className='flex gap-4'>
									<button
										type='button'
										onClick={() => {
											setMoneyType("free");
										}}
										className={cn(
											"h-[44px] mt-3 rounded-full border w-[100px]",
											"transition-colors duration-300 ease-in-out",
											moneyType === "free" ? "border-white" : "border-zinc-800"
										)}
									>
										<p
											className={cn(
												"b-text text-center",
												"transition-colors duration-300 ease-in-out",
												moneyType === "free" ? "text-white" : "text-zinc-700"
											)}
										>
											Free
										</p>
									</button>
									<button
										type='button'
										onClick={() => {
											setMoneyType("paid");
										}}
										className={cn(
											"h-[44px] mt-3 rounded-full border w-[100px]",
											"transition-colors duration-300 ease-in-out",
											moneyType === "paid" ? "border-white" : "border-zinc-800"
										)}
									>
										<p
											className={cn(
												"b-text text-center",
												"transition-colors duration-300 ease-in-out",
												moneyType === "paid" ? "text-white" : "text-zinc-700"
											)}
										>
											Paid
										</p>
									</button>
								</div>
							</div>

							<FormField
								control={form.control}
								name='workshop_fee'
								render={({ field }) => (
									<div className='w-full'>
										<p className='s-text'>
											Workshop fee{" "}
											<span className='leading-none text-[24px] text-transparent select-none'>
												*
											</span>
										</p>
										<FormInput
											id='address_link'
											{...field}
											autoComplete='off'
											placeholder='4999'
											value={field.value}
											className='mt-3'
										/>

										<FormMessage className='mt-3' />
									</div>
								)}
							/>
						</div>

						<div className='mt-7 flex justify-between gap-16'>
							<div className='w-full'>
								<FormField
									control={form.control}
									name='total_seats'
									render={({ field }) => (
										<div className='w-full'>
											<p className='s-text'>
												Total seats{" "}
												<span className='leading-none text-[24px] text-zinc-600'>
													*
												</span>
											</p>
											<FormInput
												id='total_seats'
												{...field}
												autoComplete='off'
												placeholder='100'
												value={field.value}
												className='mt-3'
											/>
											<FormMessage className='mt-3' />
										</div>
									)}
								/>
							</div>
							<div className='w-full'></div>
						</div>

						<div className='mt-20'>
							<button
								type='button'
								onClick={() => {
									handleSubmit();
								}}
								className='cursor-pointer w-full bg-white h-[60px] rounded-full'
							>
								<div className='text-[16px] font-mona text-black font-medium '>
									Save and create workshop{" "}
									{creating === true && (
										<Loader className='inline animate-spin ml-2 size-[20px]' />
									)}
								</div>
							</button>
						</div>
					</div>
				</form>
			</Form>
		</div>
	);
};

export default CreateWorkshop;
