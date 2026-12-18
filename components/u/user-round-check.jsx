import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hqwu06ozc.css';
import '../../css/r/rzcskettu.css';
import '../../css/o/ose7webyd.css';
import '../../css/y/yjrmktboi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hqwu06ozc"/><path class="rzcskettu"/><path class="ose7webyd"/><path class="yjrmktboi"/></g>`,
		"fallback": "kubai-line:user-round-check",
	});
}

export default Component;
