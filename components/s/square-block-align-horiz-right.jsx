import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ova42kyfz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ova42kyfz"/>`,
		"fallback": "qingicon:square-block-align-horiz-right",
	});
}

export default Component;
