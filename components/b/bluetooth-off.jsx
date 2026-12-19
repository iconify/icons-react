import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nux8i3biu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nux8i3biu"/>`,
		"fallback": "qingicon:bluetooth-off",
	});
}

export default Component;
