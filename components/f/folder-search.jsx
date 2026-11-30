import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/il65nobmy.css';
import '../../css/x/xv6ekfb5h.css';
import '../../css/v/vnai3cwxg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="il65nobmy"/><path class="xv6ekfb5h"/><path class="vnai3cwxg"/></g>`,
		"fallback": "kubai-line:folder-search",
	});
}

export default Component;
