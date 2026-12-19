import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vht8i_3dq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vht8i_3dq"/>`,
		"fallback": "qingicon:3-circles-link",
	});
}

export default Component;
