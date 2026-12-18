import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/w/wg5rnjzkx.css';
import '../../css/s/s8237eb3c.css';
import '../../css/d/d1skldbat.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="wg5rnjzkx"/><path class="s8237eb3c"/><path class="d1skldbat"/></g>`,
		"fallback": "biskit:earn-apr",
	});
}

export default Component;
