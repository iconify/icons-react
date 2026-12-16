import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n3celub9k.css';
import '../../css/x/xphfgvbpc.css';
import '../../css/t/ta7pzvarb.css';
import '../../css/n/nenybebgx.css';
import '../../css/j/jhlmv4beo.css';
import '../../css/n/nudfyhluf.css';
import '../../css/w/w24301qkm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="n3celub9k wm-k"/><path class="wm-deco xphfgvbpc"/><path class="ta7pzvarb wm-k"/><path class="nenybebgx wm-k"/><path class="jhlmv4beo wm-shadow"/><path class="nudfyhluf wm-shine"/><path class="w24301qkm wm-shine"/></g>`,
		"fallback": "withicons-valentine:leafy-green",
	});
}

export default Component;
