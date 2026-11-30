import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lr02_ebwb.css';
import '../../css/b/byaulp4rx.css';
import '../../css/r/rbhjlsbao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lr02_ebwb"/><path class="byaulp4rx"/><path class="rbhjlsbao"/></g>`,
		"fallback": "kineticons:microphone",
	});
}

export default Component;
