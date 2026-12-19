import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/azsp7zslk.css';
import '../../css/u/u-omk4b_j.css';
import '../../css/k/kxz-nuynn.css';
import '../../css/m/mvj4argei.css';
import '../../css/b/bloypbcag.css';
import '../../css/d/d4i0k5bvm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="azsp7zslk"/><path class="u-omk4b_j"/><path class="kxz-nuynn"/></g><path class="mvj4argei"/><path class="bloypbcag"/><path class="d4i0k5bvm"/></g>`,
		"fallback": "fmicon:status-duotone",
	});
}

export default Component;
