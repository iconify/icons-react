import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zsx3jqgti.css';
import '../../css/j/jt7lqbbkn.css';
import '../../css/l/l6ctvcbed.css';
import '../../css/s/s10_f2bqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zsx3jqgti"/><path class="jt7lqbbkn"/><path class="l6ctvcbed"/><path class="s10_f2bqs"/></g>`,
		"fallback": "fmicon:trade-broken",
	});
}

export default Component;
