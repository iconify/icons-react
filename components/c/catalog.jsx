import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/skt8xiv2c.css';
import '../../css/f/fzzlxibta.css';
import '../../css/d/dod07ac1v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="skt8xiv2c"/><line x1="7.5" x2="7.5" y1="3" y2="21"/><path class="fzzlxibta"/><circle class="dod07ac1v"/></g>`,
		"fallback": "nodo:catalog",
	});
}

export default Component;
