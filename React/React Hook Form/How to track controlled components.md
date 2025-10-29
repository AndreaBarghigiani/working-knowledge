Sometimes if you use some kind of UI libraries, the input fields that you have are controlled, in order to let RHF work with those, you have to use the `Controller` component.

This is an example with the [shadcn/ui](https://ui.shadcn.com/) library:
```jsx
import { useForm, Controller } from "react-hook-form";
const { register, handleSubmit, control } = useForm();

return (
	<Controller
		control={control}
		name="compound"
		render={({ field }) => (
			<Switch
				onCheckedChange={field.onChange}
				checked={field.value}
				ref={field.ref}
			/>
		)}
	/>
)
```
As you can see, we wrap the `Switch` component inside the `render` prop of the `Controller` component offered by the React Hook Form library. Inside the `render` we can pass a `field attribute` that allows us to track the values that are stored in `Switch`.

For a more complex use case, here's also an example on how integrate the `Select` component from shadcn/ui library:
```jsx
import { useForm, Controller } from 'react-hook-form';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const CustomSelect = () => {
  const { control } = useForm();

  const frequency = ['daily', 'weekly', 'monthly', 'yearly'];

  return (
    <Controller
      control={control}
      name='increaseFrequency'
      render={({ field }) => (
        <Select onValueChange={field.onChange}>
          <SelectTrigger>
            <SelectValue placeholder='Frequency...' />
          </SelectTrigger>
          <SelectContent>
            {frequency.map((f) => (
              <SelectItem key={f} value={f}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    />
  );
};
```
This example is still incomplete because we miss a `form` and the way to handle submit, but should be a good copy/paste starting point.