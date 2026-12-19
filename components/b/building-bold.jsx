import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lp_hz0xeh.css';
import '../../css/e/eojbrqbxs.css';
import '../../css/z/z4-lddk5e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lp_hz0xeh"/><path class="eojbrqbxs"/><path class="z4-lddk5e"/></g>`,
		"fallback": "fmicon:building-bold",
	});
}

export default Component;
