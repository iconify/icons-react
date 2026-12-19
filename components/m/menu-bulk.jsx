import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/s/sygcq2bsk.css';
import '../../css/i/inohkecgz.css';
import '../../css/d/d3u1xu73l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="sygcq2bsk"/><path class="inohkecgz"/><path class="d3u1xu73l"/></g>`,
		"fallback": "fmicon:menu-bulk",
	});
}

export default Component;
