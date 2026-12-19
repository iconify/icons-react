import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/k7o4iebcn.css';
import '../../css/f/f8_ncznuc.css';
import '../../css/p/p88stccyf.css';
import '../../css/f/fvijc2azd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="k7o4iebcn"/><path class="f8_ncznuc"/></g><path class="p88stccyf"/><path class="fvijc2azd"/></g>`,
		"fallback": "fmicon:rotate-left-grid-duotone",
	});
}

export default Component;
