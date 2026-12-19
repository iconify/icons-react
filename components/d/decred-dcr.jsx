import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/hwpudgbsm.css';
import '../../css/l/l10fpvblc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="hwpudgbsm"/><path class="l10fpvblc"/></g>`,
		"fallback": "fmicon:decred-dcr",
	});
}

export default Component;
