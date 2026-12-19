import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aax3zjz8e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aax3zjz8e"/>`,
		"fallback": "qingicon:use-as-mark",
	});
}

export default Component;
