import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g14uzgspy.css';
import '../../css/j/jglk08brf.css';
import '../../css/c/cwv67n-ve.css';
import '../../css/q/qqk_ynb0i.css';
import '../../css/l/lgu-s5bfi.css';
import '../../css/o/ovkh3pb7f.css';
import '../../css/n/nlfqzo9og.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g14uzgspy"/><path class="jglk08brf"/><path class="cwv67n-ve"/><path class="qqk_ynb0i"/><path class="lgu-s5bfi"/><path class="ovkh3pb7f"/><path class="nlfqzo9og"/></g>`,
		"fallback": "fmicon:monitor-recorder-broken",
	});
}

export default Component;
