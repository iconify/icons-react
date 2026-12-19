import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qp6yw_2zs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qp6yw_2zs"/>`,
		"fallback": "fmicon:direct-up-broken",
	});
}

export default Component;
