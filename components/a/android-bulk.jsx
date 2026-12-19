import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/od49rebiw.css';
import '../../css/p/povu-5nyb.css';
import '../../css/u/ui56r1-_s.css';
import '../../css/d/d3hk6wbkf.css';
import '../../css/i/i4roxcbff.css';
import '../../css/t/t89xlmbuh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="od49rebiw"/><path class="povu-5nyb"/><path class="ui56r1-_s"/><path class="d3hk6wbkf"/><path class="i4roxcbff"/><path class="t89xlmbuh"/></g>`,
		"fallback": "fmicon:android-bulk",
	});
}

export default Component;
