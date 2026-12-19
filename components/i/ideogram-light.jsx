import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vkylqgi7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vkylqgi7v"/>`,
		"fallback": "thesvg-color:ideogram-light",
	});
}

export default Component;
