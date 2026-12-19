import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k4k4exb0q.css';
import '../../css/l/ldrzt-b-y.css';
import '../../css/m/m7qezbc5p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k4k4exb0q"/><path class="ldrzt-b-y"/><path class="m7qezbc5p"/></g>`,
		"fallback": "fmicon:unlock",
	});
}

export default Component;
