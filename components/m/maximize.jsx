import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r5o_lcy0j.css';
import '../../css/f/f2myp_xev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r5o_lcy0j"/><path class="f2myp_xev"/></g>`,
		"fallback": "kubai-line:maximize",
	});
}

export default Component;
