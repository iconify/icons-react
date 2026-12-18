import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ugf51g_eh.css';
import '../../css/u/uuj2l1enn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ugf51g_eh"/><path class="uuj2l1enn"/></g>`,
		"fallback": "kubai-line:a-arrow-down",
	});
}

export default Component;
