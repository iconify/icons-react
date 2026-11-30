import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/adn0f_yhh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="adn0f_yhh"/>`,
		"fallback": "kineticons:message-circle",
	});
}

export default Component;
