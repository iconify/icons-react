import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wqbtornyx.css';
import '../../css/o/ojt-7tisw.css';
import '../../css/j/j0rikc5zl.css';
import '../../css/s/sagigub0x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="wqbtornyx"/><path class="ojt-7tisw"/><path class="j0rikc5zl"/><path class="sagigub0x"/></g>`,
		"fallback": "kubai-line:cherry",
	});
}

export default Component;
