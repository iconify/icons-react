import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hngrg1boy.css';
import '../../css/y/yqd4hlbbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="hngrg1boy"/><path class="yqd4hlbbh"/>`,
		"fallback": "pikaicons:chat-duo-solid",
	});
}

export default Component;
