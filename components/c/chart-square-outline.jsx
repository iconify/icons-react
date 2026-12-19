import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gm4ij9b4y.css';
import '../../css/v/vngrhnick.css';
import '../../css/v/va936tbbg.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gm4ij9b4y"/><path class="vngrhnick"/><path class="va936tbbg"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:chart-square-outline",
	});
}

export default Component;
