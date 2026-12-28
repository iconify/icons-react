import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/piyh7p03w.css';
import '../../css/t/tx957v7ng.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="piyh7p03w"/><path class="tx957v7ng"/></g>`,
		"fallback": "vadivam:graph-ring",
	});
}

export default Component;
