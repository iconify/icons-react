import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fohz--jxx.css';
import '../../css/s/s4sbqyblw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="fohz--jxx"/><path class="s4sbqyblw"/></g>`,
		"fallback": "hugeicons:eclipse",
	});
}

export default Component;
