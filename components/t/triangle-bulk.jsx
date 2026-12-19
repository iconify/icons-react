import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uf8g7wprl.css';
import '../../css/j/jig8jqb4n.css';
import '../../css/b/bieh8y2_z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uf8g7wprl"/><path class="jig8jqb4n"/><path class="bieh8y2_z"/></g>`,
		"fallback": "fmicon:triangle-bulk",
	});
}

export default Component;
