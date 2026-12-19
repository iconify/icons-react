import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/n/nrf7p2znh.css';
import '../../css/r/ray5-95br.css';
import '../../css/l/l-rco3bxs.css';
import '../../css/h/h7ee_lxar.css';
import '../../css/e/e7gg5mbsv.css';
import '../../css/e/ekv4t6yca.css';
import '../../css/s/s5abee1ww.css';
import '../../css/k/kp5fl22wt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="nrf7p2znh"/><path class="ray5-95br"/><path class="l-rco3bxs"/><path class="h7ee_lxar"/></g><path class="e7gg5mbsv"/><path class="ekv4t6yca"/><path class="s5abee1ww"/><path class="kp5fl22wt"/></g>`,
		"fallback": "fmicon:profile-2user-duotone",
	});
}

export default Component;
