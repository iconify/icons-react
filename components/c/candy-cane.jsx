import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/x/x3yyiab7u.css';
import '../../css/k/k-ons2n0i.css';
import '../../css/t/t25lorbzn.css';
import '../../css/f/fr5vlrisj.css';
import '../../css/e/evevf5bhv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="x3yyiab7u"/><path class="k-ons2n0i wm-shine"/><path class="t25lorbzn wm-k"/><path class="fr5vlrisj wm-a"/><path class="evevf5bhv wm-deco"/></g>`,
		"fallback": "withicons-kawaii:candy-cane",
	});
}

export default Component;
