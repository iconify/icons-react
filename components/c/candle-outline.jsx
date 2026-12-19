import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gx1vp_bpp.css';
import '../../css/c/cjorxdb1q.css';
import '../../css/c/ctichdcsv.css';
import '../../css/i/ijzwjqb7v.css';
import '../../css/j/jle7---sk.css';
import '../../css/o/ou21adcbo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gx1vp_bpp"/><path class="cjorxdb1q"/><path class="ctichdcsv"/><path class="ijzwjqb7v"/><path class="jle7---sk"/><path class="ou21adcbo"/></g>`,
		"fallback": "fmicon:candle-outline",
	});
}

export default Component;
