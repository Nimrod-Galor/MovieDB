import useActors from "../hooks/useActors";

import ActorList from "../components/ActorList";

export default function ActorsPage() {
    const { error, loading, actors, loadMore, hasMore} = useActors();
  return (
    <div className="wrapper">
        {error && <div className="error-message">{error.message}</div>}
  
  
        <ActorList autoLoad={true} actors={actors} loadMore={loadMore} hasMore={hasMore} loading={loading} />
        
      </div>
  )
}