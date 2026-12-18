import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y1-tpkzka.css';
import '../../css/u/uvur16ugg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y1-tpkzka"/><path class="uvur16ugg"/></g>`,
		"fallback": "biskit:arrow-up-right",
	});
}

export default Component;
