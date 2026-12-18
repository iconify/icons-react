import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/ntcm-tldf.css';
import '../../css/l/lcgbj077i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ntcm-tldf"/><path class="lcgbj077i"/><line x1="8.5" x2="12.5" y1="16.5" y2="16.5"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:file-off",
	});
}

export default Component;
