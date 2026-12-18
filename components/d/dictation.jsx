import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/avi6c_b-q.css';
import '../../css/o/og905pbke.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="avi6c_b-q"/><path class="og905pbke"/><line x1="7.25" x2="7.25" y1="14.5" y2="16"/><line x1="15" x2="20.5" y1="8" y2="8"/><line x1="15" x2="20.5" y1="12.5" y2="12.5"/><line x1="3.5" x2="20.5" y1="19.5" y2="19.5"/></g>`,
		"fallback": "nodo:dictation",
	});
}

export default Component;
