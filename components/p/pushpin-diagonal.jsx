import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s0v3w5w4m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s0v3w5w4m"/>`,
		"fallback": "qingicon:pushpin-diagonal",
	});
}

export default Component;
