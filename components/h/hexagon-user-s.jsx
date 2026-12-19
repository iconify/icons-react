import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h4o_xcave.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h4o_xcave"/>`,
		"fallback": "qingicon:hexagon-user-s",
	});
}

export default Component;
