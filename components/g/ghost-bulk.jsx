import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fywor7srb.css';
import '../../css/c/c9298xbwj.css';
import '../../css/l/lhxwnpb9x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fywor7srb"/><path class="c9298xbwj"/><path class="lhxwnpb9x"/></g>`,
		"fallback": "fmicon:ghost-bulk",
	});
}

export default Component;
