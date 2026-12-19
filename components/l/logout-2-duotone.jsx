import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/o/odwh0_bvy.css';
import '../../css/a/a4jx56i4h.css';
import '../../css/g/gjascez-z.css';
import '../../css/n/npe0gzk2j.css';
import '../../css/z/zqyeg1bkb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="odwh0_bvy"/><path class="a4jx56i4h"/></g><path class="gjascez-z"/><path class="npe0gzk2j"/><path class="zqyeg1bkb"/></g>`,
		"fallback": "fmicon:logout-2-duotone",
	});
}

export default Component;
