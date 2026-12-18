import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zarcili2p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zarcili2p"/>`,
		"fallback": "pikaicons:telegram-solid",
	});
}

export default Component;
