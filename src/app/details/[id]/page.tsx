import ShowDetailsWrapper from "@/components/home/ShowDetailsWrapper";

type Props = { params: { id: string } };

export default function DetailsPage({ params }: Props) {
  const postId = Number(params.id);
  return <ShowDetailsWrapper postId={postId} />;
}
