import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b0et5m22f.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b0et5m22f"/>`,
		"fallback": "pullo:clipboard-plus-fill",
	});
}

export default Component;
