import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fycq7sn8o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fycq7sn8o"/>`,
		"fallback": "qingicon:home-user",
	});
}

export default Component;
