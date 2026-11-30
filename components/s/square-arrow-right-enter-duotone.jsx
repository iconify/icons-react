import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/so7639bqv.css';
import '../../css/o/o8scmcc3i.css';
import '../../css/g/g7rj_-84t.css';
import '../../css/u/usqm9xb-g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="so7639bqv"/><path class="o8scmcc3i"/><path class="g7rj_-84t"/><path class="usqm9xb-g"/></g>`,
		"fallback": "kineticons:square-arrow-right-enter-duotone",
	});
}

export default Component;
