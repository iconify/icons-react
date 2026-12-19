import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tovqfc4ov.css';
import '../../css/g/g06ge2brw.css';
import '../../css/x/xhlexxb8m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tovqfc4ov"/><path class="g06ge2brw"/><path class="xhlexxb8m"/></g>`,
		"fallback": "fmicon:brifecase-cross-bold",
	});
}

export default Component;
