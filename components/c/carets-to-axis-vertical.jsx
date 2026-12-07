import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lecriwrgb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lecriwrgb"/>`,
		"fallback": "vadivam:carets-to-axis-vertical",
	});
}

export default Component;
