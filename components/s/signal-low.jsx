import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/ve-ta0bfp.css';
import '../../css/b/b-hr6-bdb.css';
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
		"content": `<g class="cuyn6tgcc"><path class="ve-ta0bfp"/><path class="b-hr6-bdb"/><path class="ezmljdbjh"/><path class="rqme_ksyo"/></g>`,
		"fallback": "kubai-line:signal-low",
	});
}

export default Component;
