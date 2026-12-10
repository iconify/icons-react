import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ai028tbda.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ai028tbda"/>`,
		"fallback": "pullo:file-warning-fill",
	});
}

export default Component;
