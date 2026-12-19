import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/sg1slwb1p.css';
import '../../css/x/xnb6t7bnr.css';
import '../../css/b/bfzrzi-be.css';
import '../../css/w/w-5-rzcqr.css';
import '../../css/v/v24h3acxo.css';
import '../../css/b/bcinpfkph.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="sg1slwb1p"/><path class="xnb6t7bnr"/><path class="bfzrzi-be"/></g><path class="w-5-rzcqr"/><path class="v24h3acxo"/><path class="bcinpfkph"/></g>`,
		"fallback": "fmicon:award-duotone",
	});
}

export default Component;
