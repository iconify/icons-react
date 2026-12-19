import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k-w-00bls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k-w-00bls"/>`,
		"fallback": "qingicon:4-circles-connect-left-bottom",
	});
}

export default Component;
