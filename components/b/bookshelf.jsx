import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sqphf23xz.css';
import '../../css/h/hw_sn9wmj.css';
import '../../css/u/ua-uz5bfj.css';
import '../../css/n/nk2l5qbvf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sqphf23xz"/><path class="hw_sn9wmj"/><path class="ua-uz5bfj"/><path class="nk2l5qbvf"/></g>`,
		"fallback": "kubai-line:bookshelf",
	});
}

export default Component;
