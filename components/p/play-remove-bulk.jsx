import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dm7cc29ov.css';
import '../../css/r/rzssnlc-y.css';
import '../../css/d/dg20agbgg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dm7cc29ov"/><path class="rzssnlc-y"/><path class="dg20agbgg"/></g>`,
		"fallback": "fmicon:play-remove-bulk",
	});
}

export default Component;
