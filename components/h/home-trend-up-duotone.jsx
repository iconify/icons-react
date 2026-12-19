import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/uvnfdmbmb.css';
import '../../css/k/kg0ghbq5g.css';
import '../../css/w/w1wco2b2i.css';
import '../../css/o/o0-ujkbgq.css';
import '../../css/b/brf206c2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="uvnfdmbmb"/><path class="kg0ghbq5g"/></g><path class="w1wco2b2i"/><path class="o0-ujkbgq"/><path class="brf206c2d"/></g>`,
		"fallback": "fmicon:home-trend-up-duotone",
	});
}

export default Component;
