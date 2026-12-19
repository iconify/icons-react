import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/i/imwwfac2r.css';
import '../../css/o/oz4-nvb_h.css';
import '../../css/e/e31u1ebin.css';
import '../../css/k/kl5x01wvo.css';
import '../../css/d/dk7y-8tim.css';
import '../../css/m/m4giy5bta.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="imwwfac2r"/><path class="oz4-nvb_h"/><path class="e31u1ebin"/><path class="kl5x01wvo"/><path class="dk7y-8tim"/></g><path class="m4giy5bta"/></g>`,
		"fallback": "fmicon:hierarchy-square-3-twotone",
	});
}

export default Component;
