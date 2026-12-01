import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ups4h0krc.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e7ygwuj1h.css';
import '../../css/z/zd83vgbqc.css';
import '../../css/p/ptm4a3b-l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary ups4h0krc"/><g class="dt0cm9dhy primary"><path class="e7ygwuj1h"/><path class="zd83vgbqc"/><path class="ptm4a3b-l"/></g>`,
		"fallback": "iconaut:columns-unbalanced-duo",
	});
}

export default Component;
