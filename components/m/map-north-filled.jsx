import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yixa2ybqp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yixa2ybqp"/>`,
		"fallback": "tabler:map-north-filled",
	});
}

export default Component;
