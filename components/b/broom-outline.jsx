import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tuf2ctb-i.css';
import '../../css/a/adg2kqcgu.css';
import '../../css/g/gzuhywbpc.css';
import '../../css/b/bl9v_pbnm.css';
import '../../css/i/i90axobqy.css';
import '../../css/x/xi2j_mbgc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tuf2ctb-i"/><path class="adg2kqcgu"/><path class="gzuhywbpc"/><path class="bl9v_pbnm"/><path class="i90axobqy"/><path class="xi2j_mbgc"/></g>`,
		"fallback": "fmicon:broom-outline",
	});
}

export default Component;
