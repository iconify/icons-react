import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/f/fm__d7bke.css';
import '../../css/q/q2sca4owg.css';
import '../../css/t/tr36jbbho.css';
import '../../css/a/a8ra-un6w.css';
import '../../css/y/yikucyled.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="fm__d7bke wm-deco"/><path class="q2sca4owg wm-deco"/><path class="tr36jbbho wm-deco"/><path class="a8ra-un6w wm-k"/><path class="wm-a yikucyled"/></g>`,
		"fallback": "withicons:dholak-blueprint",
	});
}

export default Component;
