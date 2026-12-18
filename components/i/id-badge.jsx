import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wugtiwm7n.css';
import '../../css/n/nbx60-56p.css';
import '../../css/i/imkf2-b6h.css';
import '../../css/v/v1bjevbdi.css';
import '../../css/k/kgs5uybol.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wugtiwm7n"/><path class="nbx60-56p"/><path class="imkf2-b6h"/><path class="v1bjevbdi"/><path class="kgs5uybol"/></g>`,
		"fallback": "kubai-line:id-badge",
	});
}

export default Component;
