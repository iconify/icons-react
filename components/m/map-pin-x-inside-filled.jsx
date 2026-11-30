import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/eownnri5r.css';
import '../../css/x/xvmi9q8zm.css';
import '../../css/u/uc7l8dbrh.css';
import '../../css/p/p1w4uvj5m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGMt6vleaw" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="eownnri5r"/><path class="xvmi9q8zm"/></mask><g mask="url(#SVGMt6vleaw)"><path class="uc7l8dbrh"/><path class="p1w4uvj5m"/></g></g>`,
		"fallback": "kineticons:map-pin-x-inside-filled",
	});
}

export default Component;
