import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/si0sv6krz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="si0sv6krz"/>`,
		"fallback": "qingicon:server-3",
	});
}

export default Component;
