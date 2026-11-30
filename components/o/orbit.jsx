import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nd1451-uc.css';
import '../../css/l/l2_gnh5ms.css';
import '../../css/u/ugkezcbgq.css';
import '../../css/z/zi6i3lb4t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nd1451-uc"/><path class="l2_gnh5ms"/><path class="ugkezcbgq"/><path class="zi6i3lb4t"/></g>`,
		"fallback": "kubai-line:orbit",
	});
}

export default Component;
