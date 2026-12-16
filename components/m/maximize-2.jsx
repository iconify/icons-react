import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/m/m0njsvbkr.css';
import '../../css/x/xob5fg-rw.css';
import '../../css/i/i49wp7b0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="m0njsvbkr wm-k"/><path class="wm-a xob5fg-rw"/><path class="i49wp7b0m wm-deco"/></g>`,
		"fallback": "withicons-kawaii:maximize-2",
	});
}

export default Component;
