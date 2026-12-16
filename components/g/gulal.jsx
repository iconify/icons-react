import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f4cbm8b-g.css';
import '../../css/h/h4gaf7y5e.css';
import '../../css/z/znpg50lyy.css';
import '../../css/p/pvxws6bej.css';
import '../../css/f/ftrovsfos.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f4cbm8b-g"/><path class="h4gaf7y5e wm-a"/><circle class="wm-s znpg50lyy"/><circle class="pvxws6bej wm-s"/><circle class="ftrovsfos wm-s"/></g>`,
		"fallback": "withicons:gulal",
	});
}

export default Component;
