import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tp_zv1s-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tp_zv1s-o"/>`,
		"fallback": "qingicon:uikit-space",
	});
}

export default Component;
