import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cf0ksl4df.css';
import '../../css/c/czyyt7b0j.css';
import '../../css/i/ihmxikbsm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cf0ksl4df"/><path class="czyyt7b0j"/><path class="ihmxikbsm"/></g>`,
		"fallback": "kubai-line:watch",
	});
}

export default Component;
