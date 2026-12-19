import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/non9ywbjm.css';
import '../../css/g/gjh6i-brs.css';
import '../../css/c/c0bqt0w7b.css';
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
		"content": `<g class="cuyn6tgcc"><path class="non9ywbjm"/><path class="gjh6i-brs"/><path class="c0bqt0w7b"/><path class="cqhp25bam"/><path class="s8_geubzr"/><path class="wje4r-b6m"/></g>`,
		"fallback": "fmicon:watch-status-outline",
	});
}

export default Component;
