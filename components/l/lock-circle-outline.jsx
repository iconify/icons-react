import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n-k1o6ers.css';
import '../../css/i/i19kc9b9i.css';
import '../../css/e/e3s3_ob9e.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n-k1o6ers"/><path class="i19kc9b9i"/><path class="e3s3_ob9e"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:lock-circle-outline",
	});
}

export default Component;
