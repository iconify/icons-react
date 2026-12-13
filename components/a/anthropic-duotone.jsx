import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cxl6kbohn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cxl6kbohn primary"/>`,
		"fallback": "iconaut:anthropic-duotone",
	});
}

export default Component;
