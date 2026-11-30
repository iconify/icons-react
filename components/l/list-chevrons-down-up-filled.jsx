import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/q/q95wyyyjq.css';
import '../../css/t/t407ddc6o.css';
import '../../css/d/dcemxxfpc.css';
import '../../css/q/qvr8n-cts.css';
import '../../css/r/r4_-tgsep.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGOfwzUbTO" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="q95wyyyjq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t407ddc6o"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dcemxxfpc"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qvr8n-cts"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="r4_-tgsep"/></g></mask><rect mask="url(#SVGOfwzUbTO)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:list-chevrons-down-up-filled",
	});
}

export default Component;
