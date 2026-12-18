import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/btp_izb5b.css';
import '../../css/s/s0x690b2c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="btp_izb5b"/><path class="s0x690b2c"/><line x1="10.4" x2="13.6" y1="15.75" y2="15.75"/></g>`,
		"fallback": "nodo:blood-type",
	});
}

export default Component;
