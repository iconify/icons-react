import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/zr71dab9u.css';
import '../../css/y/y0_15_1dp.css';
import '../../css/u/uc33krmrg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGky6QLcKH" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="zr71dab9u"/></mask><g mask="url(#SVGky6QLcKH)"><path class="y0_15_1dp"/></g><path class="uc33krmrg"/></g>`,
		"fallback": "kineticons:book-marked-filled",
	});
}

export default Component;
