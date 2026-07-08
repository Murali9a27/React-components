// 1 / 5

import { CounterProps } from "../types";

export default function Counter({
current,
total,
}: CounterProps) {

return(

<div>

{current} / {total}

</div>

);

}