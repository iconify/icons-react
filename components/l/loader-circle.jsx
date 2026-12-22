import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b-rd5vq8o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b-rd5vq8o"/>`,
		"fallback": "kubai-line:loader-circle",
	});
}

export default Component;
