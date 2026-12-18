import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/ve-ta0bfp.css';
import '../../css/o/otow53q6o.css';
import '../../css/e/ezmljdbjh.css';
import '../../css/r/rqme_ksyo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ve-ta0bfp"/><path class="otow53q6o"/><path class="ezmljdbjh"/><path class="rqme_ksyo"/></g>`,
		"fallback": "kubai-line:signal-medium",
	});
}

export default Component;
