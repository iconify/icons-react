import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jxen63bkg.css';
import '../../css/o/ocxqdgbuk.css';
import '../../css/n/nqje1ebgs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="2.75" y2="4.5"/><path class="jxen63bkg"/><path class="ocxqdgbuk"/><line x1="2.75" x2="21.25" y1="16.75" y2="16.75"/><path class="nqje1ebgs"/><line x1="4" x2="20" y1="19.25" y2="19.25"/></g>`,
		"fallback": "nodo:mosquito-net",
	});
}

export default Component;
