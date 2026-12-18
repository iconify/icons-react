import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r3o596bej.css';
import '../../css/q/qt-nyhbbi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r3o596bej"/><line x1="3" x2="21" y1="20.5" y2="20.5"/><line x1="9" x2="12" y1="9.5" y2="6.5"/><circle class="qt-nyhbbi"/></g>`,
		"fallback": "nodo:ground-station",
	});
}

export default Component;
