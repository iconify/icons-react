import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b70k-gblt.css';
import '../../css/n/nuoshtb8p.css';
import '../../css/d/dmaqr_bzc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="b70k-gblt"/><path class="nuoshtb8p"/><path class="dmaqr_bzc"/></g>`,
		"fallback": "kubai-line:chart-donut",
	});
}

export default Component;
