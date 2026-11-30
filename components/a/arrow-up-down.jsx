import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lunxrgc4d.css';
import '../../css/n/nf1uo7blp.css';
import '../../css/y/yw227t0mb.css';
import '../../css/w/wd-bv-4yv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lunxrgc4d"/><path class="nf1uo7blp"/><path class="yw227t0mb"/><path class="wd-bv-4yv"/></g>`,
		"fallback": "kineticons:arrow-up-down",
	});
}

export default Component;
