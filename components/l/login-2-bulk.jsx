import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aqn1a6b1k.css';
import '../../css/m/mpz3dtb5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="aqn1a6b1k"/><path class="mpz3dtb5n"/></g>`,
		"fallback": "fmicon:login-2-bulk",
	});
}

export default Component;
