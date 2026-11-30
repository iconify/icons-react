import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pswc8kb4b.css';
import '../../css/n/nugq01b5i.css';
import '../../css/j/j2a4xcybs.css';
import '../../css/e/e2l4p1bil.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pswc8kb4b"/><path class="nugq01b5i"/><path class="j2a4xcybs"/><path class="pswc8kb4b"/><path class="e2l4p1bil"/><path class="nugq01b5i"/></g>`,
		"fallback": "kineticons:guitar-duotone",
	});
}

export default Component;
