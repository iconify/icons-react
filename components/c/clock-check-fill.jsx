import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eh53-ebiq.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eh53-ebiq"/>`,
		"fallback": "pullo:clock-check-fill",
	});
}

export default Component;
