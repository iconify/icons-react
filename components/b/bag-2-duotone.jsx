import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/j/j31vdnbrc.css';
import '../../css/m/m3v24cx1c.css';
import '../../css/a/a0j0ieb4g.css';
import '../../css/d/db2krm6pe.css';
import '../../css/e/e-i_zhl5z.css';
import '../../css/s/sqivs0xhk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="j31vdnbrc"/><path class="m3v24cx1c"/></g><path class="a0j0ieb4g"/><path class="db2krm6pe"/><path class="e-i_zhl5z"/><path class="sqivs0xhk"/></g>`,
		"fallback": "fmicon:bag-2-duotone",
	});
}

export default Component;
