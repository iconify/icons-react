import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g38_2iz2i.css';
import '../../css/a/a5ka7xbbt.css';
import '../../css/v/vzyywyb7q.css';
import '../../css/e/eli7scc1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g38_2iz2i"/><line x1="9" x2="15" y1="16.5" y2="16.5"/><circle class="a5ka7xbbt"/><circle class="vzyywyb7q"/><path class="eli7scc1e"/></g>`,
		"fallback": "nodo:pickup-truck",
	});
}

export default Component;
