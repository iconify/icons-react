import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/p/p6dhlqbtd.css';
import '../../css/h/hjp_0mr0w.css';
import '../../css/w/wg-8r2bsi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="p6dhlqbtd wm-k"/><path class="hjp_0mr0w wm-a"/><path class="wg-8r2bsi wm-deco"/></g>`,
		"fallback": "withicons-kawaii:euro",
	});
}

export default Component;
