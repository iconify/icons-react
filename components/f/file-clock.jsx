import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cv6t504zt.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cv6t504zt"/>`,
		"fallback": "pullo:file-clock",
	});
}

export default Component;
