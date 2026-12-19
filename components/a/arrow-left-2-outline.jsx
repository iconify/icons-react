import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/exz_k-bmt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="exz_k-bmt"/>`,
		"fallback": "fmicon:arrow-left-2-outline",
	});
}

export default Component;
