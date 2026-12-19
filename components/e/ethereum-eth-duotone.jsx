import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mhaw87b1u.css';
import '../../css/t/teo9w1btd.css';
import '../../css/r/rvgxreb1s.css';
import '../../css/d/d41ajwbxr.css';
import '../../css/v/vj66ftb4l.css';
import '../../css/q/qg2akcbub.css';
import '../../css/m/m9kq6ubmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mhaw87b1u"/><path class="teo9w1btd"/><path class="rvgxreb1s"/></g><path class="d41ajwbxr"/><path class="vj66ftb4l"/><path class="qg2akcbub"/><path class="m9kq6ubmj"/></g>`,
		"fallback": "fmicon:ethereum-eth-duotone",
	});
}

export default Component;
