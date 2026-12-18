import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n6j10ty6m.css';
import '../../css/s/sqh2ljbau.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n6j10ty6m"/><path class="sqh2ljbau"/>`,
		"fallback": "pikaicons:send-plane-horizontal-duo-solid",
	});
}

export default Component;
