import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jjnm8c4se.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jjnm8c4se"/>`,
		"fallback": "kineticons:figma-logo",
	});
}

export default Component;
