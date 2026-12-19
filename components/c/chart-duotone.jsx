import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/i/iw28ve5ty.css';
import '../../css/c/cti53mcuw.css';
import '../../css/g/gi6rl4ior.css';
import '../../css/v/vw-rztkgf.css';
import '../../css/a/athmx-9ry.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="iw28ve5ty"/><path class="cti53mcuw"/></g><path class="gi6rl4ior"/><path class="vw-rztkgf"/><path class="athmx-9ry"/></g>`,
		"fallback": "fmicon:chart-duotone",
	});
}

export default Component;
