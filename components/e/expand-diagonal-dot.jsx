import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jeq3xpbkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jeq3xpbkn"/>`,
		"fallback": "qingicon:expand-diagonal-dot",
	});
}

export default Component;
