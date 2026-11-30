import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/l/l5mco6bvl.css';
import '../../css/c/cet8nm-sg.css';
import '../../css/x/xly85_bbb.css';
import '../../css/b/beu8enohc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG8foKGP4d" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="l5mco6bvl"/></mask><g mask="url(#SVG8foKGP4d)"><path class="cet8nm-sg"/><path class="xly85_bbb"/></g><path class="beu8enohc"/></g>`,
		"fallback": "kineticons:vote-filled",
	});
}

export default Component;
