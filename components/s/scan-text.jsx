import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/z/z43eyj83z.css';
import '../../css/s/s5dp6ib4k.css';
import '../../css/u/u5k4rkh_l.css';
import '../../css/c/c4dogeydi.css';
import '../../css/h/hf5k_1tmi.css';
import '../../css/b/bcc1o7bxl.css';
import '../../css/p/pd287dbrs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="z43eyj83z"/><path class="s5dp6ib4k"/><path class="u5k4rkh_l"/><path class="c4dogeydi"/><path class="hf5k_1tmi"/><path class="bcc1o7bxl"/><path class="pd287dbrs"/></g>`,
		"fallback": "matita:scan-text",
	});
}

export default Component;
