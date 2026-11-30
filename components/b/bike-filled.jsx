import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/l/lm764bkiz.css';
import '../../css/q/qu3djnsas.css';
import '../../css/t/tf-wl_bdz.css';
import '../../css/i/iczkec07u.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG06dXzbLl" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lm764bkiz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qu3djnsas"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="tf-wl_bdz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="iczkec07u"/></g></mask><rect mask="url(#SVG06dXzbLl)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:bike-filled",
	});
}

export default Component;
