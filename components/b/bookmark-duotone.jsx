import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/g-zm7bcuf.css';
import '../../css/n/nck709b-e.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/q/qap8awbup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="g-zm7bcuf"/><path clip-rule="evenodd" class="nck709b-e"/></g><path class="g7faa2bnd"/><path class="qap8awbup"/><path class="g7faa2bnd"/><path class="qap8awbup"/></g>`,
		"fallback": "fmicon:bookmark-duotone",
	});
}

export default Component;
