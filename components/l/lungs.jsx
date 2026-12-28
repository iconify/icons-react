import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u1e5y0ugn.css';
import '../../css/b/b8nvk7b2m.css';
import '../../css/m/mqh6tfi2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="u1e5y0ugn"/><path class="b8nvk7b2m"/><path class="mqh6tfi2f"/></g>`,
		"fallback": "kubai-line:lungs",
	});
}

export default Component;
