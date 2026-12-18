import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/oj65acbbo.css';
import '../../css/o/o45h1253k.css';
import '../../css/c/cu1elch6e.css';
import '../../css/j/jomu10b4u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="3" y2="21"/><line x1="3" x2="21" y1="12" y2="12"/><circle class="oj65acbbo"/><circle class="o45h1253k"/><circle class="cu1elch6e"/><circle class="jomu10b4u"/></g>`,
		"fallback": "nodo:chart-quadrant",
	});
}

export default Component;
