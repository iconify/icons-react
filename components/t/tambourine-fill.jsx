import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ov9_b9xmz.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ov9_b9xmz"/>`,
		"fallback": "pullo:tambourine-fill",
	});
}

export default Component;
