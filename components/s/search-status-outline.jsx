import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h8b-kxbfw.css';
import '../../css/f/fid5xwjrj.css';
import '../../css/b/b1p2-5z1c.css';
import '../../css/q/qd1bvo_9m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h8b-kxbfw"/><path class="fid5xwjrj"/><path class="b1p2-5z1c"/><path class="qd1bvo_9m"/></g>`,
		"fallback": "fmicon:search-status-outline",
	});
}

export default Component;
