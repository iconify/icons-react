import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/l/lb3-5u-4m.css';
import '../../css/q/q1rhuj8_x.css';
import '../../css/w/wbwnxwbkb.css';
import '../../css/p/pqt1gfb-v.css';
import '../../css/m/m2rd_jq6a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="lb3-5u-4m"/><path class="q1rhuj8_x"/><path class="wbwnxwbkb"/><path class="pqt1gfb-v"/><path class="m2rd_jq6a"/></g>`,
		"fallback": "biskit:routing-3",
	});
}

export default Component;
