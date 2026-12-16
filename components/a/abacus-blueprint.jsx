import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/v/v3y_pjwzg.css';
import '../../css/x/xurpiib7h.css';
import '../../css/k/kn5pvxjgd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="v3y_pjwzg wm-deco"/><path class="wm-deco xurpiib7h"/><path class="kn5pvxjgd"/></g>`,
		"fallback": "withicons:abacus-blueprint",
	});
}

export default Component;
