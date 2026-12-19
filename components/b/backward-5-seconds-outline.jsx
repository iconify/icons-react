import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/agbujlbhd.css';
import '../../css/u/un1yjycnk.css';
import '../../css/r/rrt40guao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="agbujlbhd"/><path class="un1yjycnk"/><path class="rrt40guao"/></g>`,
		"fallback": "fmicon:backward-5-seconds-outline",
	});
}

export default Component;
