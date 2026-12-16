import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/j/j_j9bhbpx.css';
import '../../css/z/z2wti8b-i.css';
import '../../css/m/mh-jiebbo.css';
import '../../css/w/wb3c7x6fa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="j_j9bhbpx"/><path class="wm-k z2wti8b-i"/><path class="mh-jiebbo wm-a"/><path class="wb3c7x6fa wm-deco"/></g>`,
		"fallback": "withicons-kawaii:chili",
	});
}

export default Component;
