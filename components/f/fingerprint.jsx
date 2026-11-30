import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cfsyjsb7f.css';
import '../../css/o/ozar16q5e.css';
import '../../css/p/pigh5mb4j.css';
import '../../css/a/aipz4tbxt.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="cfsyjsb7f"/><path class="ozar16q5e"/><path class="pigh5mb4j"/><path class="aipz4tbxt"/></g>`,
		"fallback": "kubai-duotone:fingerprint",
	});
}

export default Component;
