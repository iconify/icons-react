import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/or-6j9bxm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="or-6j9bxm"/>`,
		"fallback": "qingicon:line-point-circle",
	});
}

export default Component;
