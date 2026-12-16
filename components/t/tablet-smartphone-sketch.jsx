import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/m/mhfaxbb-g.css';
import '../../css/n/n8r37ac_j.css';
import '../../css/t/tbzhb4bzz.css';
import '../../css/a/a4odmy94o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="mhfaxbb-g"/><path class="n8r37ac_j wm-k"/><path class="tbzhb4bzz wm-k"/><path class="a4odmy94o wm-a"/></g>`,
		"fallback": "withicons:tablet-smartphone-sketch",
	});
}

export default Component;
