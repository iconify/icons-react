import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fn3l47d1f.css';
import '../../css/t/tu0tv9bgb.css';
import '../../css/s/soz420yyb.css';
import '../../css/u/uemy96bnl.css';
import '../../css/k/kxcrgerlq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="fn3l47d1f"/><path class="tu0tv9bgb wm-shine"/><path class="soz420yyb wm-k"/><path class="uemy96bnl wm-a"/><path class="kxcrgerlq wm-deco"/></g>`,
		"fallback": "withicons-kawaii:martini",
	});
}

export default Component;
