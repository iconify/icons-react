import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bv59r--8l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bv59r--8l"/>`,
		"fallback": "qingicon:diamond-cross-line-2",
	});
}

export default Component;
