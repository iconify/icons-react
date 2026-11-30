import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kgj-2cc9w.css';
import '../../css/p/p5buu7h6r.css';
import '../../css/w/w_gm6qbzh.css';
import '../../css/g/gyj2hpo3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kgj-2cc9w"/><path class="p5buu7h6r"/><path class="kgj-2cc9w"/><path class="w_gm6qbzh"/><path class="gyj2hpo3n"/></g>`,
		"fallback": "kineticons:receipt-pound-sterling-duotone",
	});
}

export default Component;
