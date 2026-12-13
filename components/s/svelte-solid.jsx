import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xyf-2wb9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xyf-2wb9f"/>`,
		"fallback": "iconaut:svelte-solid",
	});
}

export default Component;
