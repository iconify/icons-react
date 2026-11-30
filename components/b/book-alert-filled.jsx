import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/igb6hybax.css';
import '../../css/y/y8ieohb7p.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVG5TUqdeRJ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="igb6hybax"/><path class="y8ieohb7p"/></mask><g mask="url(#SVG5TUqdeRJ)"><path class="y0_15_1dp"/></g><path class="ot8yzyb7e"/></g>`,
		"fallback": "kineticons:book-alert-filled",
	});
}

export default Component;
