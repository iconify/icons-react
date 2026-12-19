import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wp2ktbc5e.css';
import '../../css/d/dv5pw8bok.css';
import '../../css/x/x52z77ejg.css';
import '../../css/f/f2nghlbib.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wp2ktbc5e"/><path class="dv5pw8bok"/><path class="x52z77ejg"/><path class="f2nghlbib"/></g>`,
		"fallback": "fmicon:3d-square-bulk",
	});
}

export default Component;
