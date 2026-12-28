import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xi3u7rb_p.css';
import '../../css/h/hkbw1lflf.css';
import '../../css/t/tgf_g-brv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xi3u7rb_p"/><path class="hkbw1lflf"/><path class="tgf_g-brv"/></g>`,
		"fallback": "kubai-line:dumbbell",
	});
}

export default Component;
