import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/x/x_ax1ybgf.css';
import '../../css/u/u3cfndb1w.css';
import '../../css/f/f8rni_w0d.css';
import '../../css/n/nk72yr81a.css';
import '../../css/l/lrqljhbiu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="x_ax1ybgf"/><path class="u3cfndb1w"/></g><path class="f8rni_w0d"/><path class="nk72yr81a"/><path class="lrqljhbiu"/></g>`,
		"fallback": "fmicon:aquarius-duotone",
	});
}

export default Component;
