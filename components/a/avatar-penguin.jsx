import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/f/f7x-iu2_t.css';
import '../../css/g/ga3oisb6q.css';
import '../../css/q/q_v2bnblm.css';
import '../../css/h/hdjqast7d.css';
import '../../css/i/i6sho7xzw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="f7x-iu2_t wm-shadow"/><path class="ga3oisb6q wm-shadow"/><path class="q_v2bnblm"/><path class="hdjqast7d"/><path class="i6sho7xzw"/></g>`,
		"fallback": "withicons-brutal:avatar-penguin",
	});
}

export default Component;
