import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/uqwz7kdaa.css';
import '../../css/y/yh9hz-bth.css';
import '../../css/k/k6xf_kb_p.css';
import '../../css/e/ej096gbux.css';
import '../../css/u/u7l_q6bhh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="uqwz7kdaa wm-k"/><path class="wm-shine yh9hz-bth"/><path class="k6xf_kb_p wm-shine"/><path class="ej096gbux wm-shine"/><path class="u7l_q6bhh wm-shine"/></g>`,
		"fallback": "withicons-lunar:file-heart",
	});
}

export default Component;
