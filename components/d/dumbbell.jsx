import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k_20l72ni.css';
import '../../css/m/m1vnejs9i.css';
import '../../css/u/ud_co9bas.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="k_20l72ni"/><path class="m1vnejs9i"/><path class="ud_co9bas"/></g>`,
		"fallback": "kubai-line:dumbbell",
	});
}

export default Component;
