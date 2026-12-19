import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/od49rebiw.css';
import '../../css/p/povu-5nyb.css';
import '../../css/n/nu7mq_buk.css';
import '../../css/d/d3hk6wbkf.css';
import '../../css/i/i4roxcbff.css';
import '../../css/m/mzq8zbe4x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="od49rebiw"/><path class="povu-5nyb"/><path class="nu7mq_buk"/><path class="d3hk6wbkf"/><path class="i4roxcbff"/><path class="mzq8zbe4x"/></g>`,
		"fallback": "fmicon:android-bold",
	});
}

export default Component;
