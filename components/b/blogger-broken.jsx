import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/j/j_wvul7zp.css';
import '../../css/f/fkyogq_hp.css';
import '../../css/q/qor3-3yfv.css';
import '../../css/c/cvj4qwjqw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="j_wvul7zp"/><path class="fkyogq_hp"/><path class="qor3-3yfv"/><path class="cvj4qwjqw"/></g>`,
		"fallback": "fmicon:blogger-broken",
	});
}

export default Component;
