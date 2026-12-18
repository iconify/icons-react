import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k-4-xw2vb.css';
import '../../css/v/v4w7ql_if.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k-4-xw2vb"/><path class="v4w7ql_if"/>`,
		"fallback": "pikaicons:vision-pro-duo-stroke",
	});
}

export default Component;
