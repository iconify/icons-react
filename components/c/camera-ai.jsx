import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gts5pebqb.css';
import '../../css/l/l84_bqbvw.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gts5pebqb"/><path class="l84_bqbvw"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:camera-ai",
	});
}

export default Component;
