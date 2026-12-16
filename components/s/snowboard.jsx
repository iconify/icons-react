import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/h/h2li_wb4d.css';
import '../../css/b/bsjr20bqw.css';
import '../../css/s/s_j05ritg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="h2li_wb4d"/><path class="bsjr20bqw"/><path class="s_j05ritg"/></g>`,
		"fallback": "withicons-bauhaus:snowboard",
	});
}

export default Component;
