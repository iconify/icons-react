import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xegt6jbrm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xegt6jbrm"/>`,
		"fallback": "qingicon:head-right",
	});
}

export default Component;
