import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o8lji-b6x.css';
import '../../css/c/ce_xqmfrz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o8lji-b6x"/><path class="ce_xqmfrz"/>`,
		"fallback": "pikaicons:smart-contract-contrast",
	});
}

export default Component;
