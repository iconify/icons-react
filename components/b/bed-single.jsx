import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/q7dai5b9r.css';
import '../../css/r/rng4d0bph.css';
import '../../css/y/yzepglbzo.css';
import '../../css/j/j-437mbgi.css';
import '../../css/p/p47rpqnpb.css';
import '../../css/h/holhzjrgv.css';
import '../../css/m/m-kfo-bic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="q7dai5b9r wm-k"/><path class="rng4d0bph wm-deco"/><path class="wm-k yzepglbzo"/><path class="j-437mbgi wm-k"/><path class="p47rpqnpb wm-shadow"/><path class="holhzjrgv wm-shine"/><path class="m-kfo-bic wm-shine"/></g>`,
		"fallback": "withicons-valentine:bed-single",
	});
}

export default Component;
