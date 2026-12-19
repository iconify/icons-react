import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/ekis3tbxk.css';
import '../../css/n/nphww36ww.css';
import '../../css/j/j4h92xbge.css';
import '../../css/b/bprn_rbuy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ekis3tbxk"/><path class="nphww36ww"/></g><path class="j4h92xbge"/><path class="bprn_rbuy"/></g>`,
		"fallback": "fmicon:flash-circle-essetional-duotone",
	});
}

export default Component;
