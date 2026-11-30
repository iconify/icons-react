import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/ls47oc7zt.css';
import '../../css/z/z1yzm810r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ls47oc7zt"/><path class="z1yzm810r"/></g>`,
		"fallback": "kubai-line:inspect",
	});
}

export default Component;
