import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m9p92up1o.css';
import '../../css/c/cy7hgibrj.css';
import '../../css/m/m5j3jabft.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m9p92up1o"/><path class="cy7hgibrj"/><path class="m5j3jabft"/></g>`,
		"fallback": "nodo:cylinder",
	});
}

export default Component;
