import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fqfo3z1lb.css';
import '../../css/g/geugj_h2x.css';
import '../../css/p/pbiw2nbdr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fqfo3z1lb"/><path class="geugj_h2x"/><path class="pbiw2nbdr"/></g>`,
		"fallback": "fmicon:direct-inbox-bold",
	});
}

export default Component;
