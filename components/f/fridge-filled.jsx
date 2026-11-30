import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/d/dnr_iyavb.css';
import '../../css/d/duxf-gb0g.css';
import '../../css/m/m1iudu-cm.css';
import '../../css/s/szn6mre7s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG85oUvc6H" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="dnr_iyavb"/><path class="duxf-gb0g"/></mask><g mask="url(#SVG85oUvc6H)"><path class="m1iudu-cm"/><path class="szn6mre7s"/></g></g>`,
		"fallback": "kineticons:fridge-filled",
	});
}

export default Component;
