import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rzssnlc-y.css';
import '../../css/d/dg20agbgg.css';
import '../../css/y/y9ho3797w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rzssnlc-y"/><path class="dg20agbgg"/><path class="y9ho3797w"/></g>`,
		"fallback": "fmicon:play-add-bulk",
	});
}

export default Component;
