import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/n/neazaobgv.css';
import '../../css/a/adgsvxlot.css';
import '../../css/x/xciqwh05j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="neazaobgv"/><path class="adgsvxlot"/><path class="xciqwh05j"/></g>`,
		"fallback": "fmicon:code-circle-bulk",
	});
}

export default Component;
