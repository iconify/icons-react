import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yr_eh1bzs.css';
import '../../css/k/k9fbqh22g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yr_eh1bzs"/><path class="k9fbqh22g"/></g>`,
		"fallback": "hugeicons:mail-add-01",
	});
}

export default Component;
