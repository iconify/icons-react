import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qxku0tbhn.css';
import '../../css/a/a5ka7xbbt.css';
import '../../css/v/vzyywyb7q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qxku0tbhn"/><line x1="9" x2="15" y1="16.5" y2="16.5"/><circle class="a5ka7xbbt"/><circle class="vzyywyb7q"/><line x1="8.5" x2="8.5" y1="13.5" y2="7"/><line x1="11.31" x2="5.69" y1="11.88" y2="8.63"/><line x1="5.69" x2="11.31" y1="11.88" y2="8.62"/></g>`,
		"fallback": "nodo:refrigerated-truck",
	});
}

export default Component;
