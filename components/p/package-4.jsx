import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pyv2_u-6m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pyv2_u-6m"/>`,
		"fallback": "qingicon:package-4",
	});
}

export default Component;
