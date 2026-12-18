import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/reh-6zbon.css';
import '../../css/k/kncpr53gf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="reh-6zbon"/><path class="kncpr53gf"/></g>`,
		"fallback": "nodo:saddle",
	});
}

export default Component;
