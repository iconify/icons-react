import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/ki1t7xe3p.css';
import '../../css/x/xms7q3bqx.css';
import '../../css/a/adwqz5opg.css';
import '../../css/b/b7pdezbid.css';
import '../../css/f/f52dm0bsu.css';
import '../../css/u/uuy5u0brh.css';
import '../../css/t/tfdv7sbax.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ki1t7xe3p"/><path class="xms7q3bqx"/><path class="adwqz5opg"/></g><path class="b7pdezbid"/><path class="f52dm0bsu"/><path class="uuy5u0brh"/><path class="tfdv7sbax"/></g>`,
		"fallback": "fmicon:scissor-duotone",
	});
}

export default Component;
