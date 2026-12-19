import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cza9dizin.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cza9dizin"/>`,
		"fallback": "fmicon:box-2-essetional-outline",
	});
}

export default Component;
