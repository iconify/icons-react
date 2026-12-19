import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zg0w87blo.css';
import '../../css/o/oowtj2f-e.css';
import '../../css/g/gkdn2dbmx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zg0w87blo"/><path class="oowtj2f-e"/><path class="gkdn2dbmx"/></g>`,
		"fallback": "fmicon:pharagraphspacing-bold",
	});
}

export default Component;
