import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hbmekgakb.css';
import '../../css/j/j_v1ybb4w.css';
import '../../css/f/f0y5839td.css';
import '../../css/u/uwujtlb-u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hbmekgakb"/><path class="j_v1ybb4w"/></g><path class="f0y5839td"/><path class="uwujtlb-u"/></g>`,
		"fallback": "fmicon:home-3-duotone",
	});
}

export default Component;
