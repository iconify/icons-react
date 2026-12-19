import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w35yin4ty.css';
import '../../css/f/fgphr8bgz.css';
import '../../css/j/j_eemacjm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w35yin4ty"/><path class="fgphr8bgz"/><path class="j_eemacjm"/></g>`,
		"fallback": "fmicon:vuesax-company-logos-bold",
	});
}

export default Component;
