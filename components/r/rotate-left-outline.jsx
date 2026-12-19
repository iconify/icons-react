import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xovif2bvx.css';
import '../../css/q/qsm99m3_b.css';
import '../../css/w/wyd55j84g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xovif2bvx"/><path class="qsm99m3_b"/><path class="wyd55j84g"/></g>`,
		"fallback": "fmicon:rotate-left-outline",
	});
}

export default Component;
