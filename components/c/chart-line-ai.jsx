import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/shegtjbeb.css';
import '../../css/z/z162c8xbz.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="shegtjbeb"/><path class="z162c8xbz"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:chart-line-ai",
	});
}

export default Component;
