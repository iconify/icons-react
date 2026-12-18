import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/issidgbdg.css';
import '../../css/l/lpvh2abfj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="issidgbdg"/><line x1="8.75" x2="10.75" y1="6" y2="6"/><line x1="13.25" x2="15.25" y1="6" y2="6"/><path class="lpvh2abfj"/></g>`,
		"fallback": "nodo:vertical-video",
	});
}

export default Component;
