import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n98m_w45f.css';
import '../../css/w/wc-fxrbor.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n98m_w45f"/><path class="wc-fxrbor"/></g>`,
		"fallback": "kubai-line:thumbs-down",
	});
}

export default Component;
