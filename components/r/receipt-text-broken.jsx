import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ec8ut1b_h.css';
import '../../css/z/zggie-bju.css';
import '../../css/n/n676ytb3j.css';
import '../../css/p/p5_or4b7e.css';
import '../../css/s/sbu-whbya.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ec8ut1b_h"/><path class="zggie-bju"/><path class="n676ytb3j"/><path class="p5_or4b7e"/><path class="sbu-whbya"/></g>`,
		"fallback": "fmicon:receipt-text-broken",
	});
}

export default Component;
