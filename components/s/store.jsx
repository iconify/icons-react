import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jow3rz6qr.css';
import '../../css/l/l4sx5ebir.css';
import '../../css/z/zx7e-wb5m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jow3rz6qr"/><path class="l4sx5ebir"/><path class="zx7e-wb5m"/></g>`,
		"fallback": "kubai-line:store",
	});
}

export default Component;
