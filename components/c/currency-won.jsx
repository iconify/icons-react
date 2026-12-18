import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n9gbf2b5f.css';
import '../../css/d/d7l0_bcbz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n9gbf2b5f"/><path class="d7l0_bcbz"/></g>`,
		"fallback": "kubai-line:currency-won",
	});
}

export default Component;
