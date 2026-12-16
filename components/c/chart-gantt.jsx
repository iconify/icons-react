import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/xkx177bjs.css';
import '../../css/w/we8erbcyq.css';
import '../../css/v/vtxs58teu.css';
import '../../css/y/y4fd99b7l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow xkx177bjs"/><path class="we8erbcyq wm-shadow"/><path class="vtxs58teu"/><path class="y4fd99b7l"/></g>`,
		"fallback": "withicons-brutal:chart-gantt",
	});
}

export default Component;
