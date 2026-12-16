import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/v/v54ohqirt.css';
import '../../css/i/i1k5qgb4u.css';
import '../../css/h/hellh__bn.css';
import '../../css/z/zi0dw7bry.css';
import '../../css/g/g1---ctng.css';
import '../../css/q/qxa0g7_pq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="v54ohqirt wm-deco"/><path class="i1k5qgb4u wm-deco"/><path class="hellh__bn wm-deco"/><path class="wm-k zi0dw7bry"/><path class="g1---ctng wm-a"/><path class="qxa0g7_pq wm-k"/></g>`,
		"fallback": "withicons:chili-blueprint",
	});
}

export default Component;
