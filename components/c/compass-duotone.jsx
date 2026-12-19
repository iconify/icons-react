import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/dlkt7j5jj.css';
import '../../css/n/n4b2l_bjv.css';
import '../../css/h/hplwf0ofs.css';
import '../../css/f/f4em7-74t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="dlkt7j5jj"/><path class="n4b2l_bjv"/></g><path class="hplwf0ofs"/><path class="f4em7-74t"/></g>`,
		"fallback": "fmicon:compass-duotone",
	});
}

export default Component;
