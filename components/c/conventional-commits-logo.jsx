import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vj9khdbxa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vj9khdbxa"/>`,
		"fallback": "kineticons:conventional-commits-logo",
	});
}

export default Component;
