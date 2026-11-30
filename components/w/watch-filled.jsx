import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/v/vkag6eb7b.css';
import '../../css/c/ckisu6j2d.css';
import '../../css/y/ypvkfgblx.css';
import '../../css/l/l3tkrzbjz.css';
import '../../css/v/v8d0sx5wa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGUIKDRd1k" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="vkag6eb7b"/></mask><g mask="url(#SVGUIKDRd1k)"><path class="ckisu6j2d"/><path class="ypvkfgblx"/></g><path class="l3tkrzbjz"/><path class="v8d0sx5wa"/></g>`,
		"fallback": "kineticons:watch-filled",
	});
}

export default Component;
