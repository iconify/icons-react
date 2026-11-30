import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cgtylp9uc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cgtylp9uc"/>`,
		"fallback": "kineticons:stack-overflow-logo",
	});
}

export default Component;
