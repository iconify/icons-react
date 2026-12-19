import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uu03g26rz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uu03g26rz"/>`,
		"fallback": "qingicon:diamond-circle-vert-line-top",
	});
}

export default Component;
