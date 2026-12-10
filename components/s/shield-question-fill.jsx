import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v10113c-h.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v10113c-h"/>`,
		"fallback": "pullo:shield-question-fill",
	});
}

export default Component;
