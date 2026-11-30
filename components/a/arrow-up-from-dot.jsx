import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/leyo6qbgq.css';
import '../../css/v/vds94vb7y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="leyo6qbgq"/><path class="vds94vb7y"/></g>`,
		"fallback": "kubai-line:arrow-up-from-dot",
	});
}

export default Component;
