import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wrpzubbun.css';
import '../../css/h/h-el3xdlg.css';
import '../../css/f/fi3iq199y.css';
import '../../css/r/r3faxubne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wrpzubbun"/><path class="h-el3xdlg"/><path class="fi3iq199y"/><path class="r3faxubne"/></g>`,
		"fallback": "kineticons:library",
	});
}

export default Component;
