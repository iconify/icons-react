import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gvct26cye.css';
import '../../css/r/rw6gqgg_y.css';
import '../../css/n/n7an6bb3w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gvct26cye"/><path class="rw6gqgg_y"/><path class="n7an6bb3w"/></g>`,
		"fallback": "fmicon:blogger-bold",
	});
}

export default Component;
