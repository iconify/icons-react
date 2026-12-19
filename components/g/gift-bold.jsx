import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wg6g3kgqq.css';
import '../../css/c/c5mf0sgjz.css';
import '../../css/u/uj5lfdi4h.css';
import '../../css/l/lehmr8fmk.css';
import '../../css/u/uy6osfsit.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wg6g3kgqq"/><path class="c5mf0sgjz"/><path class="uj5lfdi4h"/><path class="lehmr8fmk"/><path class="uy6osfsit"/></g>`,
		"fallback": "fmicon:gift-bold",
	});
}

export default Component;
