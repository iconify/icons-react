import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pcvxc7q8r.css';
import '../../css/z/ze7q16b8q.css';
import '../../css/e/eb3wjwb8w.css';
import '../../css/e/e43uw9bil.css';
import '../../css/e/eyv-47bwv.css';
import '../../css/y/yjq686bin.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pcvxc7q8r"/><path class="ze7q16b8q"/><path class="eb3wjwb8w"/><path class="e43uw9bil"/><path class="eyv-47bwv"/><path class="yjq686bin"/></g>`,
		"fallback": "fmicon:task-outline",
	});
}

export default Component;
