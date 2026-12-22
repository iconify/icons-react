import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/e1o0sgbhj.css';
import '../../css/d/d_sd5dwwr.css';
import '../../css/q/q8dwh6b2b.css';
import '../../css/j/j_1z7ybop.css';
import '../../css/e/e6-ji36kb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="e1o0sgbhj"/><path class="d_sd5dwwr"/><path class="q8dwh6b2b"/><path class="j_1z7ybop"/><path class="e6-ji36kb"/></g>`,
		"fallback": "matita:image-plus",
	});
}

export default Component;
