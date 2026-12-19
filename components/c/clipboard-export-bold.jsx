import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q01io_0oy.css';
import '../../css/p/puq5f5bpf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="q01io_0oy"/><path class="puq5f5bpf"/></g>`,
		"fallback": "fmicon:clipboard-export-bold",
	});
}

export default Component;
