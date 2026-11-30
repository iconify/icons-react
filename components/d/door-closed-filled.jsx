import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/b/bfh_mub2d.css';
import '../../css/v/vspch8ivy.css';
import '../../css/v/vl1e3obhy.css';
import '../../css/o/oqfv9rb9x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGD0Y62beh" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="bfh_mub2d"/></mask><g mask="url(#SVGD0Y62beh)"><path class="vspch8ivy"/></g><path class="vl1e3obhy"/><path class="oqfv9rb9x"/></g>`,
		"fallback": "kineticons:door-closed-filled",
	});
}

export default Component;
