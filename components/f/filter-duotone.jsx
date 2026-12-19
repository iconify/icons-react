import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/lpj_4bbuk.css';
import '../../css/n/nvhnugq7s.css';
import '../../css/l/lx4g7fg-m.css';
import '../../css/l/lakow6blh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="lpj_4bbuk"/><path class="nvhnugq7s"/></g><path class="lx4g7fg-m"/><path class="lakow6blh"/></g>`,
		"fallback": "fmicon:filter-duotone",
	});
}

export default Component;
