import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k-byjzb4z.css';
import '../../css/k/kv2qvbaju.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="k-byjzb4z"/><path class="kv2qvbaju"/></g>`,
		"fallback": "kubai-line:squares-exclude",
	});
}

export default Component;
