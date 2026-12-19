import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gfx5g96tn.css';
import '../../css/x/xwu1u3b9r.css';
import '../../css/n/nipyd_was.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gfx5g96tn"/><path class="xwu1u3b9r"/><path class="nipyd_was"/></g>`,
		"fallback": "fmicon:music-dashboard-bulk",
	});
}

export default Component;
