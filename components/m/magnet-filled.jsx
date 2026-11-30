import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/k/k2u9isalo.css';
import '../../css/i/i6zm1kubd.css';
import '../../css/d/dwlhpdbct.css';
import '../../css/s/sy_9w_bug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG5oUCHe4Z" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="k2u9isalo"/><path class="i6zm1kubd"/></mask><g mask="url(#SVG5oUCHe4Z)"><path class="dwlhpdbct"/><path class="sy_9w_bug"/></g></g>`,
		"fallback": "kineticons:magnet-filled",
	});
}

export default Component;
