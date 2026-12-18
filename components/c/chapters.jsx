import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/smgd-7oes.css';
import '../../css/h/heezhjoxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="smgd-7oes"/><path class="heezhjoxz"/><line x1="3" x2="7" y1="19.5" y2="19.5"/><line x1="10.5" x2="13.5" y1="19.5" y2="19.5"/><line x1="17" x2="21" y1="19.5" y2="19.5"/></g>`,
		"fallback": "nodo:chapters",
	});
}

export default Component;
