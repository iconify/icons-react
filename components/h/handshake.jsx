import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dhuhe7b6i.css';
import '../../css/k/k5xtufzbh.css';
import '../../css/j/jbz8vdrnc.css';
import '../../css/d/dch6bk3kv.css';
import '../../css/d/d8-u97snb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dhuhe7b6i"/><path class="k5xtufzbh"/><path class="jbz8vdrnc"/><path class="dch6bk3kv"/><path class="d8-u97snb"/></g>`,
		"fallback": "kineticons:handshake",
	});
}

export default Component;
