import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/l/ltjm4ubuf.css';
import '../../css/u/uzkdjyb9w.css';
import '../../css/e/ej1ovabir.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ltjm4ubuf"/><path class="uzkdjyb9w wm-shine"/><path class="ej1ovabir"/></g>`,
		"fallback": "withicons-kawaii:table",
	});
}

export default Component;
