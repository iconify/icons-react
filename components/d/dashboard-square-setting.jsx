import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/ddvgu8bvv.css';
import '../../css/y/yq3xa8ble.css';
import '../../css/g/givwj02kf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ddvgu8bvv"><path class="yq3xa8ble"/><path class="givwj02kf"/></g>`,
		"fallback": "hugeicons:dashboard-square-setting",
	});
}

export default Component;
