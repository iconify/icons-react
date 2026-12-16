import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/s/sqfiisb1o.css';
import '../../css/l/lzq8mubvg.css';
import '../../css/u/uglr9r9wz.css';
import '../../css/m/mkj6ilazk.css';
import '../../css/g/g9wa9_brt.css';
import '../../css/w/w49ngccqq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="sqfiisb1o"/><path class="lzq8mubvg"/><path class="uglr9r9wz wm-shine"/><path class="mkj6ilazk wm-k"/><path class="g9wa9_brt wm-a"/><path class="w49ngccqq wm-deco"/></g>`,
		"fallback": "withicons-kawaii:folder-lock",
	});
}

export default Component;
