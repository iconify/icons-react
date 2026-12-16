import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/v/v8m7inbfb.css';
import '../../css/r/rpdx0gq6z.css';
import '../../css/r/r2d67x-so.css';
import '../../css/w/wtf2aqptx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="v8m7inbfb"/><path class="rpdx0gq6z wm-k"/><path class="r2d67x-so wm-a"/><path class="wm-deco wtf2aqptx"/></g>`,
		"fallback": "withicons-kawaii:chinese-knot",
	});
}

export default Component;
