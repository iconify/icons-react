import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/w/w3bkg9_sb.css';
import '../../css/t/t5rctf5hz.css';
import '../../css/r/rbzq4bjzv.css';
import '../../css/r/rp14iqmfa.css';
import '../../css/h/h6_bi0bnd.css';
import '../../css/b/btcj4-xwu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="w3bkg9_sb wm-deco"/><path class="t5rctf5hz wm-deco"/><path class="rbzq4bjzv wm-deco"/><path class="rp14iqmfa wm-k"/><path class="h6_bi0bnd wm-a"/><path class="btcj4-xwu wm-k"/></g>`,
		"fallback": "withicons:lamp-ceiling-blueprint",
	});
}

export default Component;
