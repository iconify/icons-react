import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r5--jgb5m.css';
import '../../css/u/uvvmodbby.css';
import '../../css/a/ay3fovbvp.css';
import '../../css/h/hi7vs059r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r5--jgb5m"/><path class="uvvmodbby"/><path class="ay3fovbvp"/><path class="hi7vs059r"/></g>`,
		"fallback": "fmicon:icon-icx-outline",
	});
}

export default Component;
