import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lua6l8mdc.css';
import '../../css/n/nc6gd9i5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lua6l8mdc"/><path class="nc6gd9i5f"/></g>`,
		"fallback": "kineticons:treble-clef-duotone",
	});
}

export default Component;
