import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kslt-tbno.css';
import '../../css/r/rhpnqub_l.css';
import '../../css/n/npexi2b6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kslt-tbno"/><path class="rhpnqub_l"/><path class="npexi2b6w"/></g>`,
		"fallback": "fmicon:litecoin-ltc-broken",
	});
}

export default Component;
