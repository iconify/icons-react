import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s6k-hbbgw.css';
import '../../css/c/cbnfp92hw.css';
import '../../css/c/c7ea1dbky.css';
import '../../css/x/x9a0czblg.css';
import '../../css/c/ct7bm1idj.css';
import '../../css/k/kuyy5ybfs.css';
import '../../css/q/qsfmyjmai.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="s6k-hbbgw wm-k"/><path class="cbnfp92hw wm-k"/><path class="c7ea1dbky wm-k"/><path class="wm-shadow x9a0czblg"/><path class="ct7bm1idj wm-shine"/><path class="kuyy5ybfs wm-shine"/><path class="qsfmyjmai wm-shine"/></g>`,
		"fallback": "withicons-valentine:book-heart",
	});
}

export default Component;
