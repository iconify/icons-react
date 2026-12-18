import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jacy6yqne.css';
import '../../css/q/qn14sk97c.css';
import '../../css/n/nky1tstqg.css';
import '../../css/h/hpa1zbc-n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jacy6yqne"/><path class="qn14sk97c"/><circle class="nky1tstqg"/><circle class="hpa1zbc-n"/></g>`,
		"fallback": "nodo:car-key",
	});
}

export default Component;
