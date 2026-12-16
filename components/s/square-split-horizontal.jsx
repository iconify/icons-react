import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xjjbtm58t.css';
import '../../css/t/t7bm51b8j.css';
import '../../css/e/e-m1i5bgg.css';
import '../../css/x/x64w0obso.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="xjjbtm58t"/><path class="t7bm51b8j wm-shine"/><path class="e-m1i5bgg wm-k"/><path class="wm-a x64w0obso"/></g>`,
		"fallback": "withicons-kawaii:square-split-horizontal",
	});
}

export default Component;
