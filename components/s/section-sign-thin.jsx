import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e-5b4rbku.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e-5b4rbku"/>`,
		"fallback": "pullo:section-sign-thin",
	});
}

export default Component;
