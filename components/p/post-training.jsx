import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ftwy3abqi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ftwy3abqi"/>`,
		"fallback": "qingicon:post-training",
	});
}

export default Component;
