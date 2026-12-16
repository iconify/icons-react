import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/q/qylm_8bds.css';
import '../../css/b/bc_0f3b3t.css';
import '../../css/b/b_8oq8b5n.css';
import '../../css/k/k46hcsbog.css';
import '../../css/k/ksyhmon-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="qylm_8bds wm-deco"/><path class="bc_0f3b3t wm-deco"/><path class="b_8oq8b5n wm-deco"/><path class="k46hcsbog wm-k"/><path class="ksyhmon-m wm-a"/></g>`,
		"fallback": "withicons:fire-extinguisher-blueprint",
	});
}

export default Component;
