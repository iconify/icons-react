import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/kfxz1y15u.css';
import '../../css/d/dt3-1ac_g.css';
import '../../css/m/mby9ktkvt.css';
import '../../css/j/j3_5ebcny.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="kfxz1y15u"/><path class="dt3-1ac_g wm-k"/><path class="mby9ktkvt wm-a"/><path class="j3_5ebcny wm-s"/></g>`,
		"fallback": "withicons:spray-can-sketch",
	});
}

export default Component;
