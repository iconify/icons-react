import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/u0nj0mb2n.css';
import '../../css/p/pc2rvaclp.css';
import '../../css/y/y0_15_1dp.css';
import '../../css/o/ot8yzyb7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGPGTTHdiM" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="u0nj0mb2n"/><path class="pc2rvaclp"/></mask><g mask="url(#SVGPGTTHdiM)"><path class="y0_15_1dp"/></g><path class="ot8yzyb7e"/></g>`,
		"fallback": "kineticons:book-down-filled",
	});
}

export default Component;
