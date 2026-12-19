import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/dbhn0gb5d.css';
import '../../css/x/x_f-76b_c.css';
import '../../css/v/vregplb1p.css';
import '../../css/z/zwudznxbz.css';
import '../../css/d/d09oy0bgb.css';
import '../../css/l/l67jiab4n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="dbhn0gb5d"/><path class="x_f-76b_c"/><path class="vregplb1p"/><path class="zwudznxbz"/><path class="d09oy0bgb"/><path class="l67jiab4n"/></g>`,
		"fallback": "fmicon:candle-broken",
	});
}

export default Component;
