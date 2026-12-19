import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/y-375jbgi.css';
import '../../css/m/mxryyw84o.css';
import '../../css/v/v6hw0_bwb.css';
import '../../css/m/mszpnob4b.css';
import '../../css/e/etafuk7jc.css';
import '../../css/n/nptscu0iz.css';
import '../../css/g/g-1t7zr5o.css';
import '../../css/w/wnm44ib_y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="y-375jbgi"/><path class="mxryyw84o"/><path class="v6hw0_bwb"/><path class="mszpnob4b"/></g><path class="etafuk7jc"/><path class="nptscu0iz"/><path class="g-1t7zr5o"/><path class="wnm44ib_y"/></g>`,
		"fallback": "fmicon:wifi-duotone",
	});
}

export default Component;
