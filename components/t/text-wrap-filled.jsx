import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/t/t0r_9sbeh.css';
import '../../css/u/uvdjpkb4l.css';
import '../../css/i/i9nut27yw.css';
import '../../css/k/k6nj2fbya.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGw4q2FcDH" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t0r_9sbeh"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uvdjpkb4l"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="i9nut27yw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k6nj2fbya"/></g></mask><rect mask="url(#SVGw4q2FcDH)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:text-wrap-filled",
	});
}

export default Component;
