import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b4mvxic3w.css';
import '../../css/d/d_t4acbrw.css';
import '../../css/i/id87399vc.css';
import '../../css/e/eq-adsbtt.css';
import '../../css/w/wqnwdsbla.css';
import '../../css/v/ve8lfus9o.css';
import '../../css/h/hr1s86itx.css';
import '../../css/r/rvxe24bdc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b4mvxic3w"/><path class="d_t4acbrw"/><path class="id87399vc"/><path class="eq-adsbtt"/><path class="wqnwdsbla"/><path class="ve8lfus9o"/><path class="hr1s86itx"/><path class="rvxe24bdc"/></g>`,
		"fallback": "fmicon:truck-fast-twotone",
	});
}

export default Component;
