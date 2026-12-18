import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zv8znbbmz.css';
import '../../css/y/ygmnmoa4h.css';
import '../../css/c/c0pid4k4j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zv8znbbmz"/><path class="ygmnmoa4h"/><path class="c0pid4k4j"/></g>`,
		"fallback": "kubai-line:passport",
	});
}

export default Component;
