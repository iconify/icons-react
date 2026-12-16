import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vknskwb9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vknskwb9u"/>`,
		"fallback": "withicons-bauhaus:arrow-big-down",
	});
}

export default Component;
