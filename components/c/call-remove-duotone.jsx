import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/wf9-6s6et.css';
import '../../css/h/hl0i25bqi.css';
import '../../css/r/rh9cileug.css';
import '../../css/s/s01n04uax.css';
import '../../css/t/tih0orb1w.css';
import '../../css/j/jsd6z2wxe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="wf9-6s6et"/><path class="hl0i25bqi"/><path class="rh9cileug"/></g><path class="s01n04uax"/><path class="tih0orb1w"/><path class="jsd6z2wxe"/></g>`,
		"fallback": "fmicon:call-remove-duotone",
	});
}

export default Component;
