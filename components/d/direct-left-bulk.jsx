import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yvnkuyh_e.css';
import '../../css/s/snj220bpb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yvnkuyh_e"/><path class="snj220bpb"/></g>`,
		"fallback": "fmicon:direct-left-bulk",
	});
}

export default Component;
