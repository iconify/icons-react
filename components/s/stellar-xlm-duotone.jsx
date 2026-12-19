import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/x/xti9ozb5l.css';
import '../../css/b/b7_stobrc.css';
import '../../css/u/u2f7ns8jo.css';
import '../../css/h/htawgh5qa.css';
import '../../css/f/fl44rvb1z.css';
import '../../css/y/ycp59ov1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="xti9ozb5l"/><path class="b7_stobrc"/></g><path class="u2f7ns8jo"/><path class="htawgh5qa"/><path class="fl44rvb1z"/><path class="ycp59ov1e"/></g>`,
		"fallback": "fmicon:stellar-xlm-duotone",
	});
}

export default Component;
