import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/u-25w7wug.css';
import '../../css/k/k4-0v7zmv.css';
import '../../css/d/doa6fubmi.css';
import '../../css/a/a6qwz-bfz.css';
import '../../css/x/xbntfzb5w.css';
import '../../css/j/jx_v91qma.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="u-25w7wug"/><path class="k4-0v7zmv"/></g><path class="doa6fubmi"/><path class="a6qwz-bfz"/><path class="xbntfzb5w"/><path class="jx_v91qma"/></g>`,
		"fallback": "fmicon:quote-up-duotone",
	});
}

export default Component;
