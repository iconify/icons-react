import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a2wi1yeee.css';
import '../../css/q/qb_w0xv9r.css';
import '../../css/s/su21-9reh.css';
import '../../css/l/ljeu7s9sz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="a2wi1yeee"/><path class="qb_w0xv9r"/><path class="su21-9reh"/><path class="ljeu7s9sz"/></g>`,
		"fallback": "kubai-line:diagram-sankey",
	});
}

export default Component;
