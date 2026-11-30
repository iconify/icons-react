import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cfh2k6bnq.css';
import '../../css/b/bh9d95b1h.css';
import '../../css/x/x4kbs_b5y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cfh2k6bnq"/><path class="bh9d95b1h"/><path class="x4kbs_b5y"/></g>`,
		"fallback": "kubai-line:square-code",
	});
}

export default Component;
