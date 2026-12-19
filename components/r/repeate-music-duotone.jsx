import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/dw11u8qap.css';
import '../../css/k/k5v_33bni.css';
import '../../css/y/y53d_nbld.css';
import '../../css/n/nclnx2uph.css';
import '../../css/t/txbr_20_v.css';
import '../../css/h/hwdfw7ufx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="dw11u8qap"/><path class="k5v_33bni"/><path class="y53d_nbld"/></g><path class="nclnx2uph"/><path class="txbr_20_v"/><path class="hwdfw7ufx"/></g>`,
		"fallback": "fmicon:repeate-music-duotone",
	});
}

export default Component;
