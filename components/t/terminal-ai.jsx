import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mget3u_om.css';
import '../../css/y/yq9j38bot.css';
import '../../css/k/k4ell2v1l.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mget3u_om"/><path class="yq9j38bot"/><path class="k4ell2v1l"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:terminal-ai",
	});
}

export default Component;
