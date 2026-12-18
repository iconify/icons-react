import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/ue0l0qb1u.css';
import '../../css/k/k63zyuu6c.css';
import '../../css/e/e41tetbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ue0l0qb1u"/><path class="k63zyuu6c"/><path class="e41tetbia"/></g>`,
		"fallback": "kubai-line:circle-gauge",
	});
}

export default Component;
