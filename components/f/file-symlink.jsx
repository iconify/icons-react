import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vfg5ovywl.css';
import '../../css/t/ttatrfboj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vfg5ovywl"/><path class="ttatrfboj"/></g>`,
		"fallback": "vadivam:file-symlink",
	});
}

export default Component;
