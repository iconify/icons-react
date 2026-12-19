import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/i0yl7_bmm.css';
import '../../css/d/dkjkxe2as.css';
import '../../css/i/ima4ofbqe.css';
import '../../css/h/h9mo0segc.css';
import '../../css/n/nzu4240wr.css';
import '../../css/n/nha0hhbzv.css';
import '../../css/d/dz2hp0gxd.css';
import '../../css/j/jpu9v6f8k.css';
import '../../css/x/xai87ebyb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="i0yl7_bmm"/><path class="dkjkxe2as"/><path class="ima4ofbqe"/></g><path class="h9mo0segc"/><path class="nzu4240wr"/><path class="nha0hhbzv"/><path class="dz2hp0gxd"/><path class="jpu9v6f8k"/><path class="xai87ebyb"/></g>`,
		"fallback": "fmicon:card-remove-2-duotone",
	});
}

export default Component;
