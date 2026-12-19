import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qqxse7o2n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qqxse7o2n"/>`,
		"fallback": "fmicon:diamonds-bold",
	});
}

export default Component;
