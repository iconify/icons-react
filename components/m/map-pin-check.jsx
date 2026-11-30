import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lnwzfmiey.css';
import '../../css/d/df3jekbck.css';
import '../../css/y/yjrmktboi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lnwzfmiey"/><path class="df3jekbck"/><path class="yjrmktboi"/></g>`,
		"fallback": "kubai-line:map-pin-check",
	});
}

export default Component;
