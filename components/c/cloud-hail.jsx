import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/e_6o9ubmk.css';
import '../../css/k/kopq6dl8g.css';
import '../../css/d/d6t4mqt-q.css';
import '../../css/s/su50pkb6z.css';
import '../../css/w/wceen4wse.css';
import '../../css/f/f6t5pibcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="e_6o9ubmk"/><path class="kopq6dl8g"/><path class="d6t4mqt-q"/><path class="su50pkb6z"/><path class="wceen4wse"/><path class="f6t5pibcb"/></g>`,
		"fallback": "matita:cloud-hail",
	});
}

export default Component;
