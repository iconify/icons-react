import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k2-apbbkm.css';
import '../../css/z/z46749b-o.css';
import '../../css/t/tod5bobwq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="k2-apbbkm"/><path class="z46749b-o"/><path class="tod5bobwq"/></g>`,
		"fallback": "kubai-line:concierge-bell",
	});
}

export default Component;
