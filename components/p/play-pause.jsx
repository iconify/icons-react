import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cwtnwembl.css';
import '../../css/d/d3-rsobzn.css';
import '../../css/o/oe3fuya5m.css';
import '../../css/b/bb8yf9bxg.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cwtnwembl"/><path class="d3-rsobzn"/><path class="oe3fuya5m"/><path class="bb8yf9bxg"/></g>`,
		"fallback": "kubai-duotone:play-pause",
	});
}

export default Component;
