import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s1_qek11m.css';
import '../../css/l/ly5pc81dw.css';
import '../../css/x/x_0euwbgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="s1_qek11m"/><path class="ly5pc81dw"/><path class="s1_qek11m"/><path class="x_0euwbgq"/><path class="ly5pc81dw"/></g>`,
		"fallback": "kineticons:between-horizontal-end-duotone",
	});
}

export default Component;
