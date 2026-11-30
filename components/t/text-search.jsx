import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bi1hvpb2p.css';
import '../../css/y/y37lxsscc.css';
import '../../css/o/oog_bebpt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bi1hvpb2p"/><path class="y37lxsscc"/><path class="oog_bebpt"/></g>`,
		"fallback": "kubai-line:text-search",
	});
}

export default Component;
