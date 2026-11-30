import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jyu57bibx.css';
import '../../css/d/d-hizkyos.css';
import '../../css/k/k9t1wbbrs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jyu57bibx"/><path class="d-hizkyos"/><path class="k9t1wbbrs"/></g>`,
		"fallback": "kineticons:pi",
	});
}

export default Component;
