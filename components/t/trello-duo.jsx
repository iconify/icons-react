import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ufeen8b9f.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/llzuyv2uk.css';
import '../../css/d/dniq15w0e.css';
import '../../css/h/h54w2ubhw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary ufeen8b9f"/><g class="dt0cm9dhy primary"><path class="llzuyv2uk"/><path class="dniq15w0e"/><path class="h54w2ubhw"/></g>`,
		"fallback": "iconaut:trello-duo",
	});
}

export default Component;
