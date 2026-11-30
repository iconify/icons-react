import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tsj11wbro.css';
import '../../css/h/h4iga2--k.css';
import '../../css/u/uxfiqgp8s.css';
import '../../css/b/b2xkwpb-r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="tsj11wbro"/><path class="h4iga2--k"/><path class="uxfiqgp8s"/><path class="b2xkwpb-r"/></g>`,
		"fallback": "kubai-line:clipboard-list",
	});
}

export default Component;
