import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b3la0o58o.css';
import '../../css/w/w4k2ltn9s.css';
import '../../css/l/lpa8k6buk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="b3la0o58o"/><path class="w4k2ltn9s"/><path class="lpa8k6buk"/></g>`,
		"fallback": "kubai-line:flower-tulip",
	});
}

export default Component;
