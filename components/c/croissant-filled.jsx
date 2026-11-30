import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q_ucop73z.css';
import '../../css/t/tssdbeb6i.css';
import '../../css/u/uorwfzbbu.css';
import '../../css/p/pp4t7pblm.css';
import '../../css/g/gev1lxbdg.css';
import '../../css/t/tp4iqybup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="q_ucop73z"/><path class="tssdbeb6i"/><path class="uorwfzbbu"/><path class="pp4t7pblm"/><path class="gev1lxbdg"/><path class="tp4iqybup"/></g>`,
		"fallback": "kineticons:croissant-filled",
	});
}

export default Component;
