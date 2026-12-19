import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m-y76tboa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m-y76tboa"/>`,
		"fallback": "fmicon:direct-left-twotone",
	});
}

export default Component;
