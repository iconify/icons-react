import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j28_z4rit.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j28_z4rit"/>`,
		"fallback": "qingicon:corner-fat-left-down",
	});
}

export default Component;
