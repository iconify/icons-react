import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/snb388bsv.css';
import '../../css/v/v66t6i3oh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="snb388bsv"/><path class="v66t6i3oh"/></g>`,
		"fallback": "nodo:streaming-stick",
	});
}

export default Component;
