import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/z/zg6ektbku.css';
import '../../css/k/k_ljecc3t.css';
import '../../css/h/h1z3n86qp.css';
import '../../css/e/egwnd1b0k.css';
import '../../css/b/b572__8fz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="zg6ektbku"/><path class="k_ljecc3t wm-shine"/><path class="h1z3n86qp wm-k"/><path class="egwnd1b0k wm-a"/><path class="b572__8fz wm-deco"/></g>`,
		"fallback": "withicons-kawaii:bird",
	});
}

export default Component;
