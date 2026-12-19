import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/dmbz1xbfz.css';
import '../../css/i/ickd7xb1y.css';
import '../../css/o/obpwq5b_z.css';
import '../../css/u/u84w02k9f.css';
import '../../css/y/yppjme5hf.css';
import '../../css/j/jldtd4b9z.css';
import '../../css/m/mixt15mvj.css';
import '../../css/s/sdo_ltbms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="dmbz1xbfz"/><path class="ickd7xb1y"/><path class="obpwq5b_z"/><path class="u84w02k9f"/></g><path class="yppjme5hf"/><path class="jldtd4b9z"/><path class="mixt15mvj"/><path class="sdo_ltbms"/></g>`,
		"fallback": "fmicon:binance-usd-busd-duotone",
	});
}

export default Component;
