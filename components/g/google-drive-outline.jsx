import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o7mf6hbjf.css';
import '../../css/i/i8r-uqgcj.css';
import '../../css/d/dleqfr78o.css';
import '../../css/m/mipf8dtun.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="o7mf6hbjf"/><path class="i8r-uqgcj"/><path class="dleqfr78o"/><path class="mipf8dtun"/></g>`,
		"fallback": "fmicon:google-drive-outline",
	});
}

export default Component;
