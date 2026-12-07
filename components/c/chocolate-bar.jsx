import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ebhx_33mr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ebhx_33mr"/>`,
		"fallback": "vadivam:chocolate-bar",
	});
}

export default Component;
