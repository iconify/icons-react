import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hn8eh6beh.css';
import '../../css/v/vk37neypm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hn8eh6beh"/><path class="vk37neypm"/>`,
		"fallback": "pikaicons:pencil-edit-duo-solid",
	});
}

export default Component;
