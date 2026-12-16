import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/v/vuvw6540m.css';
import '../../css/t/tti6z5b5n.css';
import '../../css/p/pfmxle_1l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="vuvw6540m wm-k"/><path class="tti6z5b5n wm-a"/><path class="pfmxle_1l wm-deco"/></g>`,
		"fallback": "withicons-kawaii:split",
	});
}

export default Component;
