import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z50adp9ab.css';
import '../../css/m/moq3f9cjv.css';
import '../../css/t/tx_h_hblt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="2.75" y2="4"/><path class="z50adp9ab"/><rect class="moq3f9cjv"/><line x1="8" x2="16" y1="9.5" y2="9.5"/><path class="tx_h_hblt"/><line x1="9.27" x2="14.73" y1="15" y2="15"/><line x1="4.5" x2="19.5" y1="21" y2="21"/><line x1="3.5" x2="6.75" y1="5.75" y2="7"/><line x1="20.5" x2="17.25" y1="5.75" y2="7"/></g>`,
		"fallback": "nodo:lighthouse",
	});
}

export default Component;
