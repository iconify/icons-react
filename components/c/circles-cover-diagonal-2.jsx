import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/or4y755qz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="or4y755qz"/>`,
		"fallback": "qingicon:circles-cover-diagonal-2",
	});
}

export default Component;
