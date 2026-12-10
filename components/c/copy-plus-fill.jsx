import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bp_v5z8lr.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bp_v5z8lr"/>`,
		"fallback": "pullo:copy-plus-fill",
	});
}

export default Component;
