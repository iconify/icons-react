import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gmgdzmbib.css';
import '../../css/i/iauymmb4t.css';
import '../../css/x/xvs_zztsk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gmgdzmbib"/><path class="iauymmb4t"/><path class="xvs_zztsk"/></g>`,
		"fallback": "fmicon:import-2-outline",
	});
}

export default Component;
