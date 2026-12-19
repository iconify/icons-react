import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mhgqvvb8t.css';
import '../../css/o/of0299brt.css';
import '../../css/b/b_39qjbku.css';
import '../../css/b/bts1l62xl.css';
import '../../css/d/dcvudyhsm.css';
import '../../css/g/gjeqle22u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mhgqvvb8t"/><path class="of0299brt"/><path class="b_39qjbku"/></g><path class="bts1l62xl"/><path class="dcvudyhsm"/><path class="gjeqle22u"/></g>`,
		"fallback": "fmicon:lock-duotone",
	});
}

export default Component;
