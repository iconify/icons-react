import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o_r0g-x8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o_r0g-x8x"/>`,
		"fallback": "qingicon:rectangle-image-big-plus",
	});
}

export default Component;
