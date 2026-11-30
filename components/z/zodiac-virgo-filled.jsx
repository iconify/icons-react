import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/j/j_v5ttqwr.css';
import '../../css/r/rwyw3bb8e.css';
import '../../css/m/mqmcnybfg.css';
import '../../css/o/ou5fa7bzq.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGbsCf3cnD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="j_v5ttqwr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rwyw3bb8e"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mqmcnybfg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ou5fa7bzq"/></g></mask><rect mask="url(#SVGbsCf3cnD)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:zodiac-virgo-filled",
	});
}

export default Component;
