import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jx-rl-b-n.css';
import '../../css/r/rzcskettu.css';
import '../../css/g/gke9tsbts.css';
import '../../css/y/yjrmktboi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jx-rl-b-n"/><path class="rzcskettu"/><path class="gke9tsbts"/><path class="yjrmktboi"/></g>`,
		"fallback": "kubai-line:user-round-check",
	});
}

export default Component;
