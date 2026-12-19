import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/v3p8sabck.css';
import '../../css/h/hl04z0alz.css';
import '../../css/e/et5xulbks.css';
import '../../css/g/g7faa2bnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="v3p8sabck"/><path class="hl04z0alz"/></g><path class="et5xulbks"/><path class="g7faa2bnd"/></g>`,
		"fallback": "fmicon:filter-square-duotone",
	});
}

export default Component;
