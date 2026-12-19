import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s6crag3mj.css';
import '../../css/r/r4t5wml5h.css';
import '../../css/s/sg-x31bdb.css';
import '../../css/l/ls7n2vkdo.css';
import '../../css/x/xtsf7ybds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s6crag3mj"/><path class="r4t5wml5h"/><path class="sg-x31bdb"/><path class="ls7n2vkdo"/><path class="xtsf7ybds"/></g>`,
		"fallback": "fmicon:scanner-bulk",
	});
}

export default Component;
