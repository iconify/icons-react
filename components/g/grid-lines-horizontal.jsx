import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mp6bx3bsp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mp6bx3bsp"/>`,
		"fallback": "vadivam:grid-lines-horizontal",
	});
}

export default Component;
