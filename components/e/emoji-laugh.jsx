import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a-8elh8vk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a-8elh8vk"/>`,
		"fallback": "qingicon:emoji-laugh",
	});
}

export default Component;
