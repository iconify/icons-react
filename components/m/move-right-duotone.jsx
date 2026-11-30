import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ehdl9iexv.css';
import '../../css/h/h0eizju8b.css';
import '../../css/l/lekco4btq.css';
import '../../css/y/yirxaabex.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ehdl9iexv"/><path class="h0eizju8b"/><path class="lekco4btq"/><path class="yirxaabex"/></g>`,
		"fallback": "kineticons:move-right-duotone",
	});
}

export default Component;
