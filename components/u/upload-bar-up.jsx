import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q89nd3b_y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q89nd3b_y"/>`,
		"fallback": "pikaicons:upload-bar-up",
	});
}

export default Component;
