import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hfb32sjwu.css';
import '../../css/p/p47pcjbtr.css';
import '../../css/y/y85ibrydb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hfb32sjwu"/><path class="p47pcjbtr"/><path class="y85ibrydb"/></g>`,
		"fallback": "vadivam:globe-lock",
	});
}

export default Component;
