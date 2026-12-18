import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ufgarn6jo.css';
import '../../css/n/nhl5i_bpx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ufgarn6jo"/><path class="nhl5i_bpx"/></g>`,
		"fallback": "kubai-line:mars",
	});
}

export default Component;
