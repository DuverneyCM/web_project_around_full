type RemoveCardProps = {
  onConfirm: () => Promise<void>;
};

export default function RemoveCard({ onConfirm }: RemoveCardProps) {
  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    await onConfirm();
  };

  return (
    <form className="popup__form" onSubmit={handleSubmit}>
      <button className="button popup__button" type="submit">Si</button>
    </form>
  )
}

