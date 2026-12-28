import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vq2kc0ugh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vq2kc0ugh"/>`,
		"fallback": "vadivam:book-open-text",
	});
}

export default Component;
