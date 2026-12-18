import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vlwvoq9lo.css';
import '../../css/m/mf120_buf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vlwvoq9lo"/><line x1="9" x2="9" y1="8.5" y2="10"/><line x1="15" x2="15" y1="8.5" y2="10"/><path class="mf120_buf"/></g>`,
		"fallback": "nodo:face-id-x",
	});
}

export default Component;
