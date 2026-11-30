import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuofedb9k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cuofedb9k"/>`,
		"fallback": "kineticons:cncf-logo",
	});
}

export default Component;
