import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cl9ykbcbu.css';
import '../../css/l/l8m18vbkv.css';
import '../../css/t/tiiy8kboq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="cl9ykbcbu wm-k"/><path class="l8m18vbkv wm-a"/><path class="tiiy8kboq wm-deco"/></g>`,
		"fallback": "withicons-kawaii:superscript",
	});
}

export default Component;
