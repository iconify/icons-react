import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/auk0z2t9n.css';
import '../../css/g/gtgz5bp1m.css';
import '../../css/k/k6z1h8n8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="auk0z2t9n"/><line x1="3" x2="21" y1="15" y2="15"/><rect class="gtgz5bp1m"/><line x1="12" x2="12" y1="15" y2="19.5"/><line x1="8.5" x2="15.5" y1="19.5" y2="19.5"/><circle class="k6z1h8n8g"/></g>`,
		"fallback": "nodo:display-case",
	});
}

export default Component;
