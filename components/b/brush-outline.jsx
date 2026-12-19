import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x6ed6ti7u.css';
import '../../css/e/em20r9yna.css';
import '../../css/m/mrl_-5bqm.css';
import '../../css/c/che6wnbyo.css';
import '../../css/q/qgqddojgz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x6ed6ti7u"/><path class="em20r9yna"/><path class="mrl_-5bqm"/><path class="che6wnbyo"/><path class="qgqddojgz"/></g>`,
		"fallback": "fmicon:brush-outline",
	});
}

export default Component;
