import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/awp_su9mk.css';
import '../../css/p/p5h-erb6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="awp_su9mk"/><path class="p5h-erb6r"/></g>`,
		"fallback": "kubai-line:pill",
	});
}

export default Component;
