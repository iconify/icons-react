import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/ai6slhb0l.css';
import '../../css/c/cy1x1h35w.css';
import '../../css/x/x43pnolzr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ai6slhb0l"/><path class="cy1x1h35w"/><path class="x43pnolzr"/></g>`,
		"fallback": "kubai-line:pencil-case",
	});
}

export default Component;
