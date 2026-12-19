import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xvd0d6b2c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xvd0d6b2c"/>`,
		"fallback": "qingicon:line-style",
	});
}

export default Component;
