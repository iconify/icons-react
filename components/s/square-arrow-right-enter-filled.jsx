import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/xq4yeacgx.css';
import '../../css/w/wigs6kbem.css';
import '../../css/s/s55olbcqz.css';
import '../../css/g/g7rj_-84t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGX6J2Jczz" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="xq4yeacgx"/><path class="wigs6kbem"/></mask><g mask="url(#SVGX6J2Jczz)"><path class="s55olbcqz"/></g><path class="g7rj_-84t"/></g>`,
		"fallback": "kineticons:square-arrow-right-enter-filled",
	});
}

export default Component;
