import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/j/j7gwv8bmj.css';
import '../../css/t/tg99pop0q.css';
import '../../css/j/jqr8ne24y.css';
import '../../css/k/kz-cxs77e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="j7gwv8bmj wm-deco"/><path class="tg99pop0q wm-deco"/><path class="jqr8ne24y wm-k"/><path class="kz-cxs77e wm-a"/></g>`,
		"fallback": "withicons:badge-help-blueprint",
	});
}

export default Component;
