import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qkb6vjb1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qkb6vjb1b"/>`,
		"fallback": "qingicon:recycle-circle-ccw",
	});
}

export default Component;
