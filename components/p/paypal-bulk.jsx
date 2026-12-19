import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cb956rblw.css';
import '../../css/a/a7zazhbzd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cb956rblw"/><path class="a7zazhbzd"/></g>`,
		"fallback": "fmicon:paypal-bulk",
	});
}

export default Component;
