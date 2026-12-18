import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dltyx1bab.css';
import '../../css/f/f5k6qgbgv.css';
import '../../css/x/xhyt0iolb.css';
import '../../css/q/q7vl4qbvi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dltyx1bab"/><path class="f5k6qgbgv"/><path class="xhyt0iolb"/><path class="q7vl4qbvi"/></g>`,
		"fallback": "kubai-line:scale",
	});
}

export default Component;
