import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/s5j1iurxs.css';
import '../../css/b/bwrk4ickg.css';
import '../../css/z/z2_ks6bqi.css';
import '../../css/y/yld2d4blt.css';
import '../../css/d/da3loxb7r.css';
import '../../css/c/ck_jo8d4e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="s5j1iurxs"/><path class="bwrk4ickg"/></g><path class="z2_ks6bqi"/><path class="yld2d4blt"/><path class="da3loxb7r"/><path class="ck_jo8d4e"/></g>`,
		"fallback": "fmicon:heart-remove-duotone",
	});
}

export default Component;
