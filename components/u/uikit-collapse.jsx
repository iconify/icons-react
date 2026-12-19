import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rjya1zb_u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rjya1zb_u"/>`,
		"fallback": "qingicon:uikit-collapse",
	});
}

export default Component;
