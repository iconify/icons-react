import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/h/hm2w0n4xq.css';
import '../../css/y/y7r6m9blm.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="hm2w0n4xq wm-k"/><path class="wm-a y7r6m9blm"/><path class="rh9qoibkn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:recycle",
	});
}

export default Component;
