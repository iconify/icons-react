import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/ncq12ku1v.css';
import '../../css/v/vr0uqccao.css';
import '../../css/e/eisa2cb9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ncq12ku1v"/><path class="vr0uqccao"/><path class="eisa2cb9u"/></g>`,
		"fallback": "kineticons:plane-landing-filled",
	});
}

export default Component;
