import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/ntc3pvryd.css';
import '../../css/d/dri-9nw6b.css';
import '../../css/i/ig6p1kboi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG6y2PqcXi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ntc3pvryd"/></mask><g mask="url(#SVG6y2PqcXi)"><path class="dri-9nw6b"/><path class="ig6p1kboi"/></g></g>`,
		"fallback": "kineticons:send-filled",
	});
}

export default Component;
