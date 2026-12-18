import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jm7stibzk.css';
import '../../css/q/ql5fimzoc.css';
import '../../css/g/gti-dcb3s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jm7stibzk"/><path class="ql5fimzoc"/><line x1="12" x2="12" y1="7.5" y2="20.5"/><path class="gti-dcb3s"/></g>`,
		"fallback": "nodo:gift",
	});
}

export default Component;
