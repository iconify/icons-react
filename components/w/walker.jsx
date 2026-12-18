import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pqdmbkvkk.css';
import '../../css/e/e1vrspyho.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.75" x2="16.5" y1="5.5" y2="5.5"/><line x1="7.5" x2="5.5" y1="5.5" y2="20.5"/><path class="pqdmbkvkk"/><circle class="e1vrspyho"/><line x1="6.75" x2="17.25" y1="11.5" y2="11.5"/><line x1="4.25" x2="7" y1="20.75" y2="20.75"/></g>`,
		"fallback": "nodo:walker",
	});
}

export default Component;
