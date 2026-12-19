import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/q/qypexmbyv.css';
import '../../css/z/z-8_7zb4r.css';
import '../../css/m/mramiss7a.css';
import '../../css/v/v6mdj4b3w.css';
import '../../css/u/uohapmbfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="qypexmbyv"/><path class="z-8_7zb4r"/><path class="mramiss7a"/><path class="v6mdj4b3w"/><path class="uohapmbfq"/></g>`,
		"fallback": "fmicon:map-broken",
	});
}

export default Component;
