import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/enlczzbtu.css';
import '../../css/p/p-jz6ug4q.css';
import '../../css/c/cl257hber.css';
import '../../css/q/q57_urlgv.css';
import '../../css/s/spqpqwblb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="enlczzbtu"/><path class="p-jz6ug4q"/><path class="cl257hber"/><path class="p-jz6ug4q"/><path class="q57_urlgv"/><path class="spqpqwblb"/></g>`,
		"fallback": "kineticons:save-pen-duotone",
	});
}

export default Component;
