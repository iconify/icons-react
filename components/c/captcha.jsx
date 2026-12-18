import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kzeg54b4h.css';
import '../../css/l/ltrlsebhh.css';
import '../../css/s/spzci0bty.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="kzeg54b4h"/><path class="ltrlsebhh"/><path class="spzci0bty"/></g>`,
		"fallback": "nodo:captcha",
	});
}

export default Component;
