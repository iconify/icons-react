import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jmroy3ati.css';
import '../../css/v/v2ey514tl.css';
import '../../css/k/k8pcjzbtm.css';
import '../../css/c/ctoihr2tb.css';
import '../../css/f/f3a3mabzp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="jmroy3ati"/><path class="v2ey514tl wm-shine"/><path class="k8pcjzbtm wm-k"/><path class="ctoihr2tb wm-a"/><path class="f3a3mabzp wm-deco"/></g>`,
		"fallback": "withicons-kawaii:chocolate-box",
	});
}

export default Component;
