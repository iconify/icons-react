import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/c/c3147o8ct.css';
import '../../css/r/rw0bsnqxz.css';
import '../../css/x/x6zqmeo1v.css';
import '../../css/m/ml026yq5u.css';
import '../../css/c/c_1b3ephv.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG0sfaTb2z" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="c3147o8ct"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rw0bsnqxz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x6zqmeo1v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ml026yq5u"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="c_1b3ephv"/></g></mask><rect mask="url(#SVG0sfaTb2z)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:bow-arrow-filled",
	});
}

export default Component;
