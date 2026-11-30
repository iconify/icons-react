import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bq661hb2l.css';
import '../../css/i/izpz64b6w.css';
import '../../css/l/l6b_ssblp.css';
import '../../css/j/j7ic502mq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bq661hb2l"/><path class="izpz64b6w"/><path class="l6b_ssblp"/><path class="j7ic502mq"/></g>`,
		"fallback": "kineticons:pause-filled",
	});
}

export default Component;
