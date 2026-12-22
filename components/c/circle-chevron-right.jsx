import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/abgiiccfb.css';
import '../../css/s/svhobcc3y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="abgiiccfb"/><path class="svhobcc3y"/></g>`,
		"fallback": "matita:circle-chevron-right",
	});
}

export default Component;
