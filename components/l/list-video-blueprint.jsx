import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/k/k-4tu1b6t.css';
import '../../css/v/v17ui_igh.css';
import '../../css/n/n6b86jyea.css';
import '../../css/n/nkyj8fbhl.css';
import '../../css/x/x7q-0h59l.css';
import '../../css/t/t7xn9gbjz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="k-4tu1b6t wm-deco"/><path class="v17ui_igh wm-deco"/><path class="n6b86jyea wm-deco"/><path class="nkyj8fbhl wm-k"/><path class="wm-a x7q-0h59l"/><path class="t7xn9gbjz wm-k"/></g>`,
		"fallback": "withicons:list-video-blueprint",
	});
}

export default Component;
