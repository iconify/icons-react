import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vfrly0r6j.css';
import '../../css/q/qz37xcc-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vfrly0r6j"/><path clip-rule="evenodd" class="qz37xcc-j"/>`,
		"fallback": "pikaicons:lightning-thunder-electric-on-duo-solid",
	});
}

export default Component;
