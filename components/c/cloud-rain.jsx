import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y3l35tb3y.css';
import '../../css/l/lon7labiu.css';
import '../../css/t/t3rnfb0yq.css';
import '../../css/v/v1zya76yr.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y3l35tb3y"/><path class="lon7labiu"/><path class="t3rnfb0yq"/><path class="v1zya76yr"/></g>`,
		"fallback": "kubai-duotone:cloud-rain",
	});
}

export default Component;
