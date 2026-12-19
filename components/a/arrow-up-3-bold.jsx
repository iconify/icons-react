import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/el8pcqusv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="el8pcqusv"/>`,
		"fallback": "fmicon:arrow-up-3-bold",
	});
}

export default Component;
