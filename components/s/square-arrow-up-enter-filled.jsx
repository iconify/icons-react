import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/t/tgazpgbpg.css';
import '../../css/z/z-a34cbpr.css';
import '../../css/s/s55olbcqz.css';
import '../../css/m/mx4vdbcoq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGKsm5Mewc" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="tgazpgbpg"/><path class="z-a34cbpr"/></mask><g mask="url(#SVGKsm5Mewc)"><path class="s55olbcqz"/></g><path class="mx4vdbcoq"/></g>`,
		"fallback": "kineticons:square-arrow-up-enter-filled",
	});
}

export default Component;
