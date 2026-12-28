import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y6ij4i78l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y6ij4i78l"/>`,
		"fallback": "kubai-line:corner-left-down",
	});
}

export default Component;
