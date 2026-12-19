import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hshlzvbpv.css';
import '../../css/w/w36ok-bcn.css';
import '../../css/h/hf7o8acbg.css';
import '../../css/p/pap57qbqn.css';
import '../../css/g/ghqyohbtv.css';
import '../../css/f/fvijc2azd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hshlzvbpv"/><path class="w36ok-bcn"/><path class="hf7o8acbg"/></g><path class="pap57qbqn"/><path class="ghqyohbtv"/><path class="fvijc2azd"/></g>`,
		"fallback": "fmicon:cloud-change-duotone",
	});
}

export default Component;
