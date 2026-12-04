import { useNavigation } from "react-router";
import { useIsFetching } from "@tanstack/react-query";

const ProgressBar = () => {
  const navigation = useNavigation();
  const fetching = useIsFetching() > 0;

  if (fetching || navigation.state !== "idle") {
    return (
      <div className="fixed left-0 z-50 h-1 w-full overflow-hidden bg-gray-200">
        <div className="absolute h-full w-2/3 animate-progress bg-green-400"></div>
      </div>
    );
  }
  return null;
};

export default ProgressBar;
