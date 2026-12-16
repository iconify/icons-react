import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/u/uwmzfgnfv.css';
import '../../css/o/ouruvjban.css';
import '../../css/g/gr8x26bsr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="uwmzfgnfv wm-k"/><path class="ouruvjban wm-a"/><path class="gr8x26bsr wm-deco"/></g>`,
		"fallback": "withicons-kawaii:maximize",
	});
}

export default Component;
