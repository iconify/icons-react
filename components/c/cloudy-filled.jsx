import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/piu9icbqz.css';
import '../../css/d/da77zbbjf.css';
import '../../css/d/d6dk5tv4j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="piu9icbqz"/><path class="da77zbbjf"/><path class="d6dk5tv4j"/></g>`,
		"fallback": "kineticons:cloudy-filled",
	});
}

export default Component;
