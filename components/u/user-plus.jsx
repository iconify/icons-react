import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lj26zn_hu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lj26zn_hu"/>`,
		"fallback": "qingicon:user-plus",
	});
}

export default Component;
