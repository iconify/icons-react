import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bti7vdyfa.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bti7vdyfa"/>`,
		"fallback": "pullo:replace-light",
	});
}

export default Component;
