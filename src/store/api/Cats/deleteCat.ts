import { EndpointBuilder } from "@reduxjs/toolkit/query/react";
import { ApiBuilder } from "@type/apiTypes";
import { DeleteCatResponse } from "@type/carsTypes";

const deleteCat = (
  builder: EndpointBuilder<ApiBuilder, "Engine" | "Cats" | "Winners", "api">,
) =>
  builder.mutation<DeleteCatResponse, number>({
    query: (id) => ({
      url: `garage/${id}`,
      method: "DELETE",
    }),
    invalidatesTags: ["Cats"],
  });

export default deleteCat;
