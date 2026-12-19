import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mhgqvvb8t.css';
import '../../css/o/of0299brt.css';
import '../../css/r/r2vtw3bsa.css';
import '../../css/g/gjeqle22u.css';
import '../../css/q/q44sw8j6a.css';
import '../../css/d/dcvudyhsm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mhgqvvb8t"/><path class="of0299brt"/><path class="r2vtw3bsa"/></g><path class="gjeqle22u"/><path class="q44sw8j6a"/><path class="dcvudyhsm"/></g>`,
		"fallback": "fmicon:unlock-duotone",
	});
}

export default Component;
