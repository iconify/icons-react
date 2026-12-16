import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r9a6ksbms.css';
import '../../css/u/uqoonysof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r9a6ksbms"/><path class="uqoonysof"/></g>`,
		"fallback": "kubai-line:hand",
	});
}

export default Component;
