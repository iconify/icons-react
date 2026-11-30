import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/ltq63cc2j.css';
import '../../css/n/nf4disq_m.css';
import '../../css/m/msx-1ab4z.css';
import '../../css/b/b6wo4xk7b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ltq63cc2j"/><path class="nf4disq_m"/><path class="msx-1ab4z"/><path class="b6wo4xk7b"/></g>`,
		"fallback": "kineticons:cloud-moon-rain",
	});
}

export default Component;
