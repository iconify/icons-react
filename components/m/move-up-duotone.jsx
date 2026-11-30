import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w5ap5_2mc.css';
import '../../css/r/rqk6dgk1s.css';
import '../../css/g/g1xo98bpv.css';
import '../../css/d/dxon-mtqm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w5ap5_2mc"/><path class="rqk6dgk1s"/><path class="g1xo98bpv"/><path class="dxon-mtqm"/></g>`,
		"fallback": "kineticons:move-up-duotone",
	});
}

export default Component;
