import { Search } from "lucide-react";
import Form from "next/form";
import { Button } from "./ui/button";
const SearchBar = () => {
  return (
    <div className="relative w-full max-w-md">
      <Form action={"/search"} className="flex items-center relative">
        <input
          type="text"
          name="q"
          placeholder="Search events..."
          className="w-full px-6 py-1 pl-8 border rounded-md focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 focus:ring-primary"
        />
        <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
        <Button
          type="submit"
          size={"sm"}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 text-sm font-medium disabled:cursor-not-allowed"
        >
          Search
        </Button>
      </Form>
    </div>
  );
};

export default SearchBar;
