import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eysqs6bhg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eysqs6bhg"/>`,
		"fallback": "nodo:chevron-expand-horizontal",
	});
}

export default Component;
