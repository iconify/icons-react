import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/r/r7xk8o29f.css';
import '../../css/v/ve539obsq.css';
import '../../css/m/m91it7bsg.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGOd4E3cma" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="r7xk8o29f"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ve539obsq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="m91it7bsg"/></g></mask><rect mask="url(#SVGOd4E3cma)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:type-filled",
	});
}

export default Component;
