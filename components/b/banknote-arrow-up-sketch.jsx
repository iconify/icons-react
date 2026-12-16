import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/or-r73y6j.css';
import '../../css/a/aqiuplbwl.css';
import '../../css/k/kr1l_vb4j.css';
import '../../css/c/c2__42kod.css';
import '../../css/z/zx-69lego.css';
import '../../css/w/w-sdqibvw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="or-r73y6j"/><path class="aqiuplbwl wm-k"/><path class="kr1l_vb4j wm-s"/><path class="c2__42kod wm-k"/><path class="wm-a zx-69lego"/><path class="w-sdqibvw wm-s"/></g>`,
		"fallback": "withicons:banknote-arrow-up-sketch",
	});
}

export default Component;
