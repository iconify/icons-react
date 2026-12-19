import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/np1qqqb0e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="np1qqqb0e"/>`,
		"fallback": "qingicon:signal-low",
	});
}

export default Component;
