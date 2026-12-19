import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/myxf991ym.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="myxf991ym"/>`,
		"fallback": "qingicon:square-arrow-in-down-left-s",
	});
}

export default Component;
