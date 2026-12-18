import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d2i7x5b8p.css';
import '../../css/q/qgo0r984f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="d2i7x5b8p"/><path class="qgo0r984f"/></g>`,
		"fallback": "kubai-line:pointer",
	});
}

export default Component;
