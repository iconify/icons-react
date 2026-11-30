import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s7v1wibpe.css';
import '../../css/t/thplzf0_k.css';
import '../../css/w/ww-0l3b9z.css';
import '../../css/d/dfm9btwnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s7v1wibpe"/><path class="thplzf0_k"/><path class="ww-0l3b9z"/><path class="dfm9btwnt"/></g>`,
		"fallback": "kubai-line:file-sliders",
	});
}

export default Component;
