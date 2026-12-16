import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/o/ojm0g0b0w.css';
import '../../css/c/cvkvj-pkr.css';
import '../../css/f/f-7ggccxk.css';
import '../../css/u/uu33brb9k.css';
import '../../css/u/uy2x--bdm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ojm0g0b0w"/><path class="cvkvj-pkr"/><path class="f-7ggccxk wm-shine"/><path class="uu33brb9k wm-k"/><path class="uy2x--bdm wm-a"/></g>`,
		"fallback": "withicons-kawaii:circle-dot",
	});
}

export default Component;
