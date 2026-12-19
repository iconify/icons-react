import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gd9mftbcq.css';
import '../../css/c/cgcbw4b4n.css';
import '../../css/o/o3lghfbas.css';
import '../../css/c/cqhp25bam.css';
import '../../css/s/s8_geubzr.css';
import '../../css/w/wje4r-b6m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gd9mftbcq"/><path class="cgcbw4b4n"/><path class="o3lghfbas"/><path class="cqhp25bam"/><path class="s8_geubzr"/><path class="wje4r-b6m"/></g>`,
		"fallback": "fmicon:watch-status-bulk",
	});
}

export default Component;
