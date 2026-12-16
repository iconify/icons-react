import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/ind8sfb8r.css';
import '../../css/n/n8zbrqsir.css';
import '../../css/d/dxbpe0bgw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ind8sfb8r"/><path class="n8zbrqsir"/><path class="dxbpe0bgw"/></g>`,
		"fallback": "withicons-bauhaus:pinata",
	});
}

export default Component;
