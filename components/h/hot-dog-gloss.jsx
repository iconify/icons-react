import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mumhwrbms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mumhwrbms"/>`,
		"fallback": "withicons:hot-dog-gloss",
	});
}

export default Component;
