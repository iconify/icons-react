import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jdx9vxbhg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jdx9vxbhg"/>`,
		"fallback": "kineticons:filter",
	});
}

export default Component;
