import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/gwe-4mbea.css';
import '../../css/k/k95g2medt.css';
import '../../css/h/hfe-57rvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGqZDTve8h" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="gwe-4mbea"/></mask><g mask="url(#SVGqZDTve8h)"><path class="k95g2medt"/></g><path class="hfe-57rvs"/></g>`,
		"fallback": "kineticons:carton-filled",
	});
}

export default Component;
