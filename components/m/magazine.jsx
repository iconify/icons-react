import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yc3ip9lgf.css';
import '../../css/x/x3co3eb8y.css';
import '../../css/k/kteoxy4qv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yc3ip9lgf"/><line x1="12" x2="12" y1="6.5" y2="20.5"/><path class="x3co3eb8y"/><circle class="kteoxy4qv"/><line x1="14.5" x2="18.5" y1="9" y2="9"/><line x1="14.5" x2="18.5" y1="12" y2="12"/><line x1="14.5" x2="17" y1="15" y2="15"/></g>`,
		"fallback": "nodo:magazine",
	});
}

export default Component;
