import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qqewmj3mc.css';
import '../../css/f/fwsgfv-gw.css';
import '../../css/h/hw4smnbfv.css';
import '../../css/t/t410n_byc.css';
import '../../css/p/picyj-qtx.css';
import '../../css/x/xfyl6-ckx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qqewmj3mc"/><circle class="fwsgfv-gw"/><circle class="hw4smnbfv"/><circle class="t410n_byc"/><circle class="picyj-qtx"/><circle class="xfyl6-ckx"/></g>`,
		"fallback": "nodo:sandpaper",
	});
}

export default Component;
