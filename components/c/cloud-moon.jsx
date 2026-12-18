import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zvxj0bc6h.css';
import '../../css/r/rpr9gabxa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zvxj0bc6h"/><path class="rpr9gabxa"/></g>`,
		"fallback": "biskit:cloud-moon",
	});
}

export default Component;
