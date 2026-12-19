import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yuh4s2bik.css';
import '../../css/d/d54s9xvel.css';
import '../../css/x/xl3h81x6n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yuh4s2bik"/><path class="d54s9xvel"/><path class="xl3h81x6n"/></g>`,
		"fallback": "fmicon:arrange-square-2-bulk",
	});
}

export default Component;
