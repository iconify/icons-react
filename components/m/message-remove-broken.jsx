import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/z/z3393ccni.css';
import '../../css/n/nm13g0b-l.css';
import '../../css/k/k4lgzvb8x.css';
import '../../css/g/gqmipd94t.css';
import '../../css/z/znxty-bcw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="z3393ccni"/><path class="nm13g0b-l"/><path class="k4lgzvb8x"/><path class="gqmipd94t"/><path class="znxty-bcw"/></g>`,
		"fallback": "fmicon:message-remove-broken",
	});
}

export default Component;
