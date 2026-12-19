import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i1cloq0vv.css';
import '../../css/v/v4jjyrp8e.css';
import '../../css/x/xndm9u0os.css';
import '../../css/q/qsc4-d6sj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i1cloq0vv"/><path class="v4jjyrp8e"/><path class="xndm9u0os"/><path class="qsc4-d6sj"/></g>`,
		"fallback": "fmicon:arrow-swap-horizontal-outline",
	});
}

export default Component;
