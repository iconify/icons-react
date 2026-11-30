import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/h/h-tlk0bug.css';
import '../../css/m/m5ko7zubd.css';
import '../../css/a/a12rdgb0n.css';
import '../../css/p/p_1vqw1ep.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGYsK0FcUj" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h-tlk0bug"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="m5ko7zubd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a12rdgb0n"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="p_1vqw1ep"/></g></mask><rect mask="url(#SVGYsK0FcUj)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:zodiac-gemini-filled",
	});
}

export default Component;
