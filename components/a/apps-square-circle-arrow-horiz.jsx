import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dsc93vmgp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dsc93vmgp"/>`,
		"fallback": "qingicon:apps-square-circle-arrow-horiz",
	});
}

export default Component;
