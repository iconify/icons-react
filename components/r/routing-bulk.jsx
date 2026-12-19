import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q7nzvgbyu.css';
import '../../css/a/atr6ypzep.css';
import '../../css/x/xizpx3bhu.css';
import '../../css/p/p-tw71bci.css';
import '../../css/k/kwtog-bfi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="q7nzvgbyu"/><path class="atr6ypzep"/><path class="xizpx3bhu"/><path class="p-tw71bci"/><path class="kwtog-bfi"/></g>`,
		"fallback": "fmicon:routing-bulk",
	});
}

export default Component;
