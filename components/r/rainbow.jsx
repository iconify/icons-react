import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fyimktb6c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fyimktb6c"/>`,
		"fallback": "qingicon:rainbow",
	});
}

export default Component;
