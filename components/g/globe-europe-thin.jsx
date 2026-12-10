import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cqgeq7bdo.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cqgeq7bdo"/>`,
		"fallback": "pullo:globe-europe-thin",
	});
}

export default Component;
