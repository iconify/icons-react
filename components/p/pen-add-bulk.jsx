import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ijh4i6bzd.css';
import '../../css/m/m4h8lnofo.css';
import '../../css/h/hjvrocclz.css';
import '../../css/b/bpoagmcxg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ijh4i6bzd"/><path class="m4h8lnofo"/><path class="hjvrocclz"/><path class="bpoagmcxg"/></g>`,
		"fallback": "fmicon:pen-add-bulk",
	});
}

export default Component;
