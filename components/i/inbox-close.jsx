import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n9t3h8itl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n9t3h8itl"/>`,
		"fallback": "qingicon:inbox-close",
	});
}

export default Component;
