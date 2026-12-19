import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y-375jbgi.css';
import '../../css/m/mxryyw84o.css';
import '../../css/v/v6hw0_bwb.css';
import '../../css/m/mszpnob4b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y-375jbgi"/><path class="mxryyw84o"/><path class="v6hw0_bwb"/><path class="mszpnob4b"/></g>`,
		"fallback": "fmicon:wifi-outline",
	});
}

export default Component;
