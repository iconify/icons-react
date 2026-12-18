import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rd4gb0y1p.css';
import '../../css/i/iq8o3jbrz.css';
import '../../css/u/u1j1robpz.css';
import '../../css/i/iccwyqbam.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rd4gb0y1p"/><path class="iq8o3jbrz"/><path class="u1j1robpz"/><path class="iccwyqbam"/></g>`,
		"fallback": "biskit:receipt-add",
	});
}

export default Component;
