import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mvc3ljb_p.css';
import '../../css/e/em1ysfbvt.css';
import '../../css/a/agcrfgbvg.css';
import '../../css/l/lypqwzbtq.css';
import '../../css/a/a_ygc_bgm.css';
import '../../css/n/nenm5zbkk.css';
import '../../css/i/ityo8lbdk.css';
import '../../css/p/p7fz4lbuz.css';
import '../../css/j/jhfinibuy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mvc3ljb_p"/><path class="em1ysfbvt"/><path class="agcrfgbvg"/><path class="lypqwzbtq"/></g><path class="a_ygc_bgm"/><path class="nenm5zbkk"/><path class="ityo8lbdk"/><path class="p7fz4lbuz"/><path class="jhfinibuy"/></g>`,
		"fallback": "fmicon:box-tick-duotone",
	});
}

export default Component;
