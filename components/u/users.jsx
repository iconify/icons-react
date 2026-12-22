import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/e7xo8gndz.css';
import '../../css/w/w69cgzbgs.css';
import '../../css/s/s00eubbgr.css';
import '../../css/z/zptv1-b7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="e7xo8gndz"/><path class="w69cgzbgs"/><path class="s00eubbgr"/><path class="zptv1-b7g"/></g>`,
		"fallback": "matita:users",
	});
}

export default Component;
