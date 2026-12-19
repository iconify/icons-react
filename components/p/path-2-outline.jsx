import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qhds22xbk.css';
import '../../css/b/bkfgnsz3z.css';
import '../../css/u/un866xbpc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qhds22xbk"/><path class="bkfgnsz3z"/><path class="un866xbpc"/><path class="qhds22xbk"/><path class="bkfgnsz3z"/><path class="un866xbpc"/></g>`,
		"fallback": "fmicon:path-2-outline",
	});
}

export default Component;
