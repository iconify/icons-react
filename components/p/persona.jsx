import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rtum2dbvw.css';
import '../../css/v/vlfpssodi.css';
import '../../css/n/nr5-ms46u.css';
import '../../css/n/n8qr88bat.css';
import '../../css/i/ieivh34lm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="rtum2dbvw"/><circle class="vlfpssodi"/><path class="nr5-ms46u"/><circle class="n8qr88bat"/><circle class="ieivh34lm"/></g>`,
		"fallback": "nodo:persona",
	});
}

export default Component;
