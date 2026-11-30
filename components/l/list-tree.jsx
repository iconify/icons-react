import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d_hhgbc-j.css';
import '../../css/j/jlhz29brb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="d_hhgbc-j"/><path class="jlhz29brb"/></g>`,
		"fallback": "kubai-line:list-tree",
	});
}

export default Component;
