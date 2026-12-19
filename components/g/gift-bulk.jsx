import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mqsm6qb7z.css';
import '../../css/c/c5mf0sgjz.css';
import '../../css/p/p0mx1xs6k.css';
import '../../css/b/b2mfl-vdp.css';
import '../../css/x/xcu95wb5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mqsm6qb7z"/><path class="c5mf0sgjz"/><path class="p0mx1xs6k"/><path class="b2mfl-vdp"/><path class="xcu95wb5r"/></g>`,
		"fallback": "fmicon:gift-bulk",
	});
}

export default Component;
