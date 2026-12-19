import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mq6o3j02e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mq6o3j02e"/>`,
		"fallback": "qingicon:neural-network",
	});
}

export default Component;
