import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y_3yammho.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y_3yammho"/>`,
		"fallback": "qingicon:square-chevron-double-right",
	});
}

export default Component;
