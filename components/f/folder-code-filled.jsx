import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/z65bc0b1c.css';
import '../../css/e/e_x0u-b9k.css';
import '../../css/u/uhhjqob-p.css';
import '../../css/t/t_hl83buc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGQOMwDbzm" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="z65bc0b1c"/><path class="e_x0u-b9k"/></mask><g mask="url(#SVGQOMwDbzm)"><path class="uhhjqob-p"/><path class="t_hl83buc"/></g></g>`,
		"fallback": "kineticons:folder-code-filled",
	});
}

export default Component;
