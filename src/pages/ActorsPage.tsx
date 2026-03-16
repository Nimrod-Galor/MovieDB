import useActors from "../hooks/useActors";

import TitleSearch from "../components/TitleSearch";
import ActorList from "../components/ActorList";

import type { JSX } from "react";

export default function ActorsPage(): JSX.Element {
    const { error, loading, titles, loadMore, hasMore, setSelectedList} = useActors();
  return (
    <div className="wrapper">
        {error && <div className="error-message">{error.message}</div>}
  
        <TitleSearch loading={loading} setSelectedList={setSelectedList} />
  
        <ActorList autoLoad={true} actors={titles?.map(title => ({...title, dataType: "person"}))} loadMore={loadMore} hasMore={hasMore} loading={loading} />
        
      </div>
  )
}