import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/b/bc8ka3m9m.css';
import '../../css/i/isz5v1bsy.css';
import '../../css/g/g77gbabdu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGktuOccpH" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="bc8ka3m9m"/></mask><g mask="url(#SVGktuOccpH)"><path class="isz5v1bsy"/><path class="g77gbabdu"/></g></g>`,
		"fallback": "kineticons:toggle-on-filled",
	});
}

export default Component;
