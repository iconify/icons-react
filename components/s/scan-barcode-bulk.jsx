import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q5fswv56b.css';
import '../../css/z/zcb6j4b0k.css';
import '../../css/t/tg-breyic.css';
import '../../css/z/z4g2ijpvn.css';
import '../../css/r/rzrdo_bmf.css';
import '../../css/k/ku_rs74wf.css';
import '../../css/n/n3eqg0_2u.css';
import '../../css/u/ue3u-ygik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="q5fswv56b"/><path class="zcb6j4b0k"/><path class="tg-breyic"/><path class="z4g2ijpvn"/><path class="rzrdo_bmf"/><path class="ku_rs74wf"/><path class="n3eqg0_2u"/><path class="ue3u-ygik"/></g>`,
		"fallback": "fmicon:scan-barcode-bulk",
	});
}

export default Component;
