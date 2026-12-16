import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/o/ozeoptb9e.css';
import '../../css/i/imjz9qboh.css';
import '../../css/o/o-8c5ebzy.css';
import '../../css/g/g74667kjo.css';
import '../../css/l/luzmoe25m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ozeoptb9e"/><path class="imjz9qboh wm-shine"/><path class="o-8c5ebzy wm-k"/><path class="g74667kjo wm-a"/><path class="luzmoe25m wm-deco"/></g>`,
		"fallback": "withicons-kawaii:mandarin-orange",
	});
}

export default Component;
