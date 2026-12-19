import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hyl__xbbf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hyl__xbbf"/>`,
		"fallback": "qingicon:settings-2",
	});
}

export default Component;
