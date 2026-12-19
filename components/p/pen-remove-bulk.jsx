import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rcmyl6ycc.css';
import '../../css/i/ijh4i6bzd.css';
import '../../css/m/m4h8lnofo.css';
import '../../css/h/hjvrocclz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rcmyl6ycc"/><path class="ijh4i6bzd"/><path class="m4h8lnofo"/><path class="hjvrocclz"/></g>`,
		"fallback": "fmicon:pen-remove-bulk",
	});
}

export default Component;
