import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/haq1j0b5g.css';
import '../../css/y/yl4l6bbwo.css';
import '../../css/b/b4opcoitq.css';
import '../../css/n/nclnx2uph.css';
import '../../css/t/txbr_20_v.css';
import '../../css/o/o1877-ffx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="haq1j0b5g"/><path class="yl4l6bbwo"/><path class="b4opcoitq"/></g><path class="nclnx2uph"/><path class="txbr_20_v"/><path class="o1877-ffx"/></g>`,
		"fallback": "fmicon:repeate-one-duotone",
	});
}

export default Component;
