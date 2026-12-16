import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/i/i57yq5b5a.css';
import '../../css/q/qmauy_88m.css';
import '../../css/l/lvk83nb7b.css';
import '../../css/q/qmnfak5sl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="i57yq5b5a wm-deco"/><path class="qmauy_88m wm-deco"/><path class="lvk83nb7b wm-k"/><path class="qmnfak5sl wm-a"/></g>`,
		"fallback": "withicons:bed-single-blueprint",
	});
}

export default Component;
