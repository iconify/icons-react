import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/v/vpd85dbob.css';
import '../../css/n/n7vvj6bwd.css';
import '../../css/f/fys3bibiq.css';
import '../../css/v/v2nmbtdke.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="vpd85dbob"/></g><path class="n7vvj6bwd"/><path class="fys3bibiq"/><path class="v2nmbtdke"/></g>`,
		"fallback": "fmicon:dollar-square-duotone",
	});
}

export default Component;
