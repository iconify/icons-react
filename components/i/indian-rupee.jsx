import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/h/hgsuqx9ph.css';
import '../../css/s/s5ur64nst.css';
import '../../css/t/tgsx53bsj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="hgsuqx9ph wm-k"/><path class="s5ur64nst wm-a"/><path class="tgsx53bsj wm-deco"/></g>`,
		"fallback": "withicons-kawaii:indian-rupee",
	});
}

export default Component;
