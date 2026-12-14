import { redirect } from "next/navigation";

// The selected-work list lives on the home page. Old /explorations links land there.
export default function ExplorationsPage() {
  redirect("/#selected-work");
}
