import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/f/fihz9yidg.css';
import '../../css/c/cfz25mbev.css';
import '../../css/u/u9cr9bcye.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVGvbY3UbYr" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fihz9yidg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cfz25mbev"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="u9cr9bcye"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sxs-rfblv"/></g></mask><rect mask="url(#SVGvbY3UbYr)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:earbuds-off-filled",
	});
}

export default Component;
