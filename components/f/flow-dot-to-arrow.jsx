import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u-mr0dbdd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u-mr0dbdd"/>`,
		"fallback": "qingicon:flow-dot-to-arrow",
	});
}

export default Component;
