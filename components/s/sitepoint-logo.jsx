import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uo95vd_0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uo95vd_0m"/>`,
		"fallback": "kineticons:sitepoint-logo",
	});
}

export default Component;
