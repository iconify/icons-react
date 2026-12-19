import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qzq4ugb1u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qzq4ugb1u"/>`,
		"fallback": "qingicon:circle-image-big-plus",
	});
}

export default Component;
