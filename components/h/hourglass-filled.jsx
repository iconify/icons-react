import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/z/zybis2bck.css';
import '../../css/r/ra3chl2vc.css';
import '../../css/w/wh9h-ni1y.css';
import '../../css/j/j0rl-mb3h.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGvkVVjdoa" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zybis2bck"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ra3chl2vc"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wh9h-ni1y"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="j0rl-mb3h"/></g></mask><rect mask="url(#SVGvkVVjdoa)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:hourglass-filled",
	});
}

export default Component;
