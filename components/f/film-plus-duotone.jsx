import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dbiabvblg.css';
import '../../css/v/v1i90wbzw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dbiabvblg secondary"/><path class="primary v1i90wbzw"/></g>`,
		"fallback": "iconaut:film-plus-duotone",
	});
}

export default Component;
