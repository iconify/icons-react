import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/b/b-y_ulwoc.css';
import '../../css/c/c0mj85p2y.css';
import '../../css/a/aprt8-enl.css';
import '../../css/n/ngd8blbkj.css';
import '../../css/x/xgrfb-bqu.css';
import '../../css/p/p7oh19n1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG6tI0rdyA" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="b-y_ulwoc"/><path class="c0mj85p2y"/></mask><g mask="url(#SVG6tI0rdyA)"><path class="aprt8-enl"/></g><path class="ngd8blbkj"/><path class="xgrfb-bqu"/><path class="p7oh19n1k"/></g>`,
		"fallback": "kineticons:trash-2-filled",
	});
}

export default Component;
