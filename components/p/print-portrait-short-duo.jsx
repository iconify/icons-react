import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vq4ojzvjf.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dvk7s2yma.css';
import '../../css/s/svgi-wbea.css';
import '../../css/n/no2p_qdyf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary vq4ojzvjf"/><g class="dt0cm9dhy primary"><path class="dvk7s2yma"/><path class="svgi-wbea"/><path class="no2p_qdyf"/></g>`,
		"fallback": "iconaut:print-portrait-short-duo",
	});
}

export default Component;
