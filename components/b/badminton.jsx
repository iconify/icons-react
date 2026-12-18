import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ith87b9fg.css';
import '../../css/h/hxkeltz4c.css';
import '../../css/f/fz-ezw1tl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ith87b9fg"/><path class="hxkeltz4c"/><path class="fz-ezw1tl"/></g>`,
		"fallback": "kubai-line:badminton",
	});
}

export default Component;
