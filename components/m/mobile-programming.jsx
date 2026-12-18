import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rk6e8ubqn.css';
import '../../css/u/utrhacbou.css';
import '../../css/m/mhqt-holx.css';
import '../../css/k/kjfjlfq0x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="rk6e8ubqn"/><path class="utrhacbou"/><path class="mhqt-holx"/><path class="kjfjlfq0x"/></g>`,
		"fallback": "biskit:mobile-programming",
	});
}

export default Component;
