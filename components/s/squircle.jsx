import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vpunf6box.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vpunf6box"/>`,
		"fallback": "kineticons:squircle",
	});
}

export default Component;
