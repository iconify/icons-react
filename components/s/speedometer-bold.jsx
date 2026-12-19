import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uys4n6buq.css';
import '../../css/k/ki6492bqd.css';
import '../../css/a/a56qm63ju.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uys4n6buq"/><path class="ki6492bqd"/><path class="a56qm63ju"/></g>`,
		"fallback": "fmicon:speedometer-bold",
	});
}

export default Component;
