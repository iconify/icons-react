import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m7u6s57wd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m7u6s57wd"/>`,
		"fallback": "fmicon:hierarchy-square-2-bold",
	});
}

export default Component;
