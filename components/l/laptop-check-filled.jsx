import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/p6t77he-p.css';
import '../../css/t/tikd98e_a.css';
import '../../css/g/g5yevhbzo.css';
import '../../css/c/cjsg0ab2y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGFiKWqbOG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="p6t77he-p"/></mask><g mask="url(#SVGFiKWqbOG)"><path class="tikd98e_a"/><path class="g5yevhbzo"/></g><path class="cjsg0ab2y"/></g>`,
		"fallback": "kineticons:laptop-check-filled",
	});
}

export default Component;
