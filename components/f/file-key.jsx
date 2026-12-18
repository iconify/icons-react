import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-rt0smax.css';
import '../../css/l/lcgbj077i.css';
import '../../css/s/syrivwbfp.css';
import '../../css/d/d2mr6bcrp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r-rt0smax"/><path class="lcgbj077i"/><circle class="syrivwbfp"/><path class="d2mr6bcrp"/><line x1="14.25" x2="14.25" y1="15" y2="16.75"/></g>`,
		"fallback": "nodo:file-key",
	});
}

export default Component;
