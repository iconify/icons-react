import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jtsy8uj8v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jtsy8uj8v"/>`,
		"fallback": "qingicon:expand-diagonal-dot-flip",
	});
}

export default Component;
