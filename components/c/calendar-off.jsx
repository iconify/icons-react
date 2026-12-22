import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/smucyac2v.css';
import '../../css/i/i74m58b3e.css';
import '../../css/g/gkm61ob6o.css';
import '../../css/f/fnlqdws6s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="smucyac2v"/><path class="i74m58b3e"/><path class="gkm61ob6o"/><path class="fnlqdws6s"/></g>`,
		"fallback": "matita:calendar-off",
	});
}

export default Component;
