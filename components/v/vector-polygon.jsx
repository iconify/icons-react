import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/evtjhk_om.css';
import '../../css/u/u3xcyachx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="evtjhk_om"/><path class="u3xcyachx"/></g>`,
		"fallback": "kubai-line:vector-polygon",
	});
}

export default Component;
