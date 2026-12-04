import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/efv08rb7d.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y5mcnlb9h.css';
import '../../css/l/leqo6kb5z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="efv08rb7d secondary"/><g class="dt0cm9dhy primary"><path class="y5mcnlb9h"/><path class="leqo6kb5z"/></g>`,
		"fallback": "iconaut:outlet-type-g-duo",
	});
}

export default Component;
