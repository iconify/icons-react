import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m3340qbvp.css';
import '../../css/k/k6wtbtynl.css';
import '../../css/w/wxelw4qif.css';
import '../../css/s/s2__xs-ta.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m3340qbvp"/><rect class="k6wtbtynl"/><line x1="10.25" x2="8.5" y1="8.25" y2="4.75"/><circle class="wxelw4qif"/><line x1="14.25" x2="16.25" y1="8.5" y2="5"/><circle class="s2__xs-ta"/></g>`,
		"fallback": "nodo:pin-cushion",
	});
}

export default Component;
