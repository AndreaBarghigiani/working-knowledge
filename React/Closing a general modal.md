You need many modals inside an application, and countless approaches exist to close them. 
The simplest form is to build each modal separately and have it handle its own state, but this will reduce the reusability of both: the modal and the content that lives inside it.

Inside my latest project, I am using [Shadcn/ui](https://ui.shadcn.com/), a great collection of components that offers a great base of styles that you can customize as you wish via TailwindCSS. The best part is that it is built on top of another amazing UI library called [Radix UI](https://www.radix-ui.com/) that handles all the most important parts of accessibility.

But building a modal component requires **a lot of code**, and even though Shadcn simplifies it a lot, it couldn't be better to pass from this:
```ts
const useModal = () => {
  const [open, setOpen] = useState(false);

  // any other modal-related state can go in this hook
  
  return { open, setOpen }
};

interface AddGeneralModalProps
  extends DialogProps,
    VariantProps<typeof contentVariants> {
  modal: ReturnType<typeof useModal>
}

const AddGeneralModal = ({ children, size, modal }: AddGeneralModalProps) => {
  return (
    <Dialog open={modal.open} onOpenChange={modal.setOpen}>
      <DialogTrigger asChild>
        <Button className={buttonVariants()}>Open Modal</Button>
      </DialogTrigger>
      <DialogContent className={cn(contentVariants({ size }))}>
        <DialogHeader>
          <DialogTitle>Modal Title</DialogTitle>
          <DialogDescription>
            Modal Desc
          </DialogDescription>
        </DialogHeader>

        {children}
      </DialogContent>
    </Dialog>
  );
};

export default AddGeneralModal;

// Usage:
const SpecificForm = (props: { onSuccess: () => void | Promise<void>}) => {
  const { mutate } = api.model.post.useMutation({
    onSuccess: async () => {
      await props.onSuccess()
    },
  });

  return (
    <Form>
      <Button onClick={ () => mutate() }> Submit < /Button>
    </Form>
  )
}

const MyPage = () => {
  const modal = useModal();

  return (
    <AddGeneralModal modal={modal}>
      <SpecificForm onSuccess={() => modal.setOpen(false)} />
    </AddGeneralModal>
  )
}
```