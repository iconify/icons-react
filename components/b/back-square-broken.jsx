import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qmtlkpblz.css';
import '../../css/e/eos12hnvi.css';
import '../../css/i/imb1_vbcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qmtlkpblz"/><path class="eos12hnvi"/><path class="imb1_vbcb"/></g>`,
		"fallback": "fmicon:back-square-broken",
	});
}

export default Component;
