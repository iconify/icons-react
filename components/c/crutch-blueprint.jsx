import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/l/lh7kn7bkc.css';
import '../../css/e/e1c43v1yu.css';
import '../../css/i/i4auybbai.css';
import '../../css/w/wkkclytou.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="lh7kn7bkc wm-deco"/><path class="e1c43v1yu wm-deco"/><path class="i4auybbai wm-deco"/><path class="wkkclytou wm-k"/></g>`,
		"fallback": "withicons:crutch-blueprint",
	});
}

export default Component;
