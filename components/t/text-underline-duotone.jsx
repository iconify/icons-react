import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/v3p8sabck.css';
import '../../css/b/b8h5-lbtn.css';
import '../../css/g/g56c_rbjd.css';
import '../../css/h/h2bsjbchs.css';
import '../../css/e/ed6vq0bma.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="v3p8sabck"/><path class="b8h5-lbtn"/><path class="g56c_rbjd"/></g><path class="h2bsjbchs"/><path class="ed6vq0bma"/></g>`,
		"fallback": "fmicon:text-underline-duotone",
	});
}

export default Component;
