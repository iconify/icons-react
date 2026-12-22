import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/y4ky6eyvq.css';
import '../../css/y/ygd_xgb4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="y4ky6eyvq"/><path class="ygd_xgb4a"/></g>`,
		"fallback": "matita:navigation-off",
	});
}

export default Component;
