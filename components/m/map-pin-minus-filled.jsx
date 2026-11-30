import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/s/sxb-et-gp.css';
import '../../css/g/g-kmxqb-l.css';
import '../../css/q/qsu9n_98r.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG2DUuuXqS" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sxb-et-gp"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g-kmxqb-l"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qsu9n_98r"/></g></mask><rect mask="url(#SVG2DUuuXqS)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:map-pin-minus-filled",
	});
}

export default Component;
