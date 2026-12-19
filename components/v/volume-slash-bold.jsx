import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nio-0lx6n.css';
import '../../css/z/z8dqjgb2n.css';
import '../../css/w/w8dpg5b3s.css';
import '../../css/p/p4ay8vs3a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nio-0lx6n"/><path class="z8dqjgb2n"/><path class="w8dpg5b3s"/><path class="p4ay8vs3a"/></g>`,
		"fallback": "fmicon:volume-slash-bold",
	});
}

export default Component;
