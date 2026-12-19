import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lcvh2bcoh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lcvh2bcoh"/>`,
		"fallback": "qingicon:layout-3-blocks-square",
	});
}

export default Component;
