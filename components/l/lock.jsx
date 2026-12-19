import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fg4t7bcir.css';
import '../../css/m/m7qezbc5p.css';
import '../../css/k/k4k4exb0q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fg4t7bcir"/><path class="m7qezbc5p"/><path class="k4k4exb0q"/></g>`,
		"fallback": "fmicon:lock",
	});
}

export default Component;
