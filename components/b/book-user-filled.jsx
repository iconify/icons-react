import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/i1jutbufx.css';
import '../../css/y/y0_15_1dp.css';
import '../../css/u/ur03dybvr.css';
import '../../css/o/ogahqnwjw.css';
import '../../css/o/ot8yzyb7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG1jajUbtJ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="i1jutbufx"/></mask><g mask="url(#SVG1jajUbtJ)"><path class="y0_15_1dp"/><path class="ur03dybvr"/><path class="ogahqnwjw"/></g><path class="ot8yzyb7e"/></g>`,
		"fallback": "kineticons:book-user-filled",
	});
}

export default Component;
