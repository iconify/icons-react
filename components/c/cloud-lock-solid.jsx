import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/h/ht6kx44jw.css';
import '../../css/u/urwegnb1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="ht6kx44jw"/><path class="urwegnb1e wm-s"/></g>`,
		"fallback": "withicons:cloud-lock-solid",
	});
}

export default Component;
