import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/l/l9lv5_bcf.css';
import '../../css/x/x26a8iq1c.css';
import '../../css/y/yys__yant.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="l9lv5_bcf wm-k"/><path class="wm-a x26a8iq1c"/><path class="wm-deco yys__yant"/></g>`,
		"fallback": "withicons-kawaii:scan-line",
	});
}

export default Component;
