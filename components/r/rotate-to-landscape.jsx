import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nuseu5z2g.css';
import '../../css/t/t_8-575hq.css';
import '../../css/u/uqzxroixz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nuseu5z2g"/><path class="t_8-575hq"/><path class="uqzxroixz"/></g>`,
		"fallback": "kubai-line:rotate-to-landscape",
	});
}

export default Component;
