import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xayo2bc5h.css';
import '../../css/f/f4fg31b1q.css';
import '../../css/u/uaehq5dzr.css';
import '../../css/u/ueqebm97s.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xayo2bc5h"/><path class="f4fg31b1q"/><path class="uaehq5dzr"/><path class="ueqebm97s"/></g>`,
		"fallback": "kubai-duotone:train",
	});
}

export default Component;
