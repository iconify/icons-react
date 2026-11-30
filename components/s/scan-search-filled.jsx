import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/f/f2j4vdbep.css';
import '../../css/h/h4ur6gb8c.css';
import '../../css/p/p0rrbmbkl.css';
import '../../css/s/sekj3oble.css';
import '../../css/l/l7tz4wtzp.css';
import '../../css/u/u0_5i1bgj.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGbqA5w6CX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="f2j4vdbep"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h4ur6gb8c"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="p0rrbmbkl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sekj3oble"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l7tz4wtzp"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="u0_5i1bgj"/></g></mask><rect mask="url(#SVGbqA5w6CX)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:scan-search-filled",
	});
}

export default Component;
