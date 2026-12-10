import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dhdep1sap.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dhdep1sap"/>`,
		"fallback": "pullo:trumpet-fill",
	});
}

export default Component;
