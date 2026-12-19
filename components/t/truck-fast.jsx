import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cerr7vegy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cerr7vegy"/>`,
		"fallback": "qingicon:truck-fast",
	});
}

export default Component;
