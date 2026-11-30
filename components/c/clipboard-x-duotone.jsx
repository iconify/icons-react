import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hcy6nbc6c.css';
import '../../css/t/to9rd8bqg.css';
import '../../css/f/f21qdeb7h.css';
import '../../css/v/vxz7um5so.css';
import '../../css/q/qwuiuke1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hcy6nbc6c"/><path class="to9rd8bqg"/><path class="to9rd8bqg"/><path class="f21qdeb7h"/><path class="vxz7um5so"/><path class="qwuiuke1m"/></g>`,
		"fallback": "kineticons:clipboard-x-duotone",
	});
}

export default Component;
