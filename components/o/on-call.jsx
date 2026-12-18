import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hgi6rxzak.css';
import '../../css/c/crc1j1oau.css';
import '../../css/g/guimd9b-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hgi6rxzak"/><circle class="crc1j1oau"/><path class="guimd9b-o"/></g>`,
		"fallback": "nodo:on-call",
	});
}

export default Component;
