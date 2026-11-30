import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/h/hvo1oxjrb.css';
import '../../css/f/flo2slmho.css';
import '../../css/a/a7rca48-n.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGjJvSJbLP" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hvo1oxjrb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="flo2slmho"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a7rca48-n"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sxs-rfblv"/></g></mask><rect mask="url(#SVGjJvSJbLP)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:eye-off-filled",
	});
}

export default Component;
