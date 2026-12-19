import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/kpp75bb-f.css';
import '../../css/b/bbyto-bgd.css';
import '../../css/t/tk6h4nisp.css';
import '../../css/b/basa94fix.css';
import '../../css/n/nxzmsbczy.css';
import '../../css/z/z39uo7bmo.css';
import '../../css/e/ev96y9b2o.css';
import '../../css/m/m0ah7ebam.css';
import '../../css/v/vx709gbvk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="kpp75bb-f"/><path class="bbyto-bgd"/><path class="tk6h4nisp"/><path class="basa94fix"/></g><path class="nxzmsbczy"/><path class="z39uo7bmo"/><path class="ev96y9b2o"/><path class="m0ah7ebam"/><path class="vx709gbvk"/></g>`,
		"fallback": "fmicon:hierarchy-duotone",
	});
}

export default Component;
