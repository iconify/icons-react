import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j44u0-bqx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j44u0-bqx"/>`,
		"fallback": "qingicon:wifi-full",
	});
}

export default Component;
