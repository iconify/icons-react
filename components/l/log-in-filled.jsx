import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/x/xol3axbhr.css';
import '../../css/u/ug3z9lush.css';
import '../../css/r/r9g7owbnq.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGm0VU4bmy" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xol3axbhr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ug3z9lush"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="r9g7owbnq"/></g></mask><rect mask="url(#SVGm0VU4bmy)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:log-in-filled",
	});
}

export default Component;
