import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/b_l_xcc6o.css';
import '../../css/l/l1e99xvwp.css';
import '../../css/d/dimtsbcis.css';
import '../../css/b/bs85xwbeu.css';
import '../../css/m/m1-2h_b1g.css';
import '../../css/f/fxw2ro70c.css';
import '../../css/f/fkggk_n3m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="b_l_xcc6o"/><path class="l1e99xvwp"/><path class="dimtsbcis"/></g><path class="bs85xwbeu"/><path class="m1-2h_b1g"/><path class="fxw2ro70c"/><path class="fkggk_n3m"/></g>`,
		"fallback": "fmicon:ticket-star-duotone",
	});
}

export default Component;
