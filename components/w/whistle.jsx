import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/l7-tzr0ns.css';
import '../../css/m/mc3rmm98y.css';
import '../../css/b/b_6l-1b5w.css';
import '../../css/t/tcjeb3cxm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="l7-tzr0ns"/><path class="mc3rmm98y"/><path class="b_6l-1b5w"/><path class="tcjeb3cxm"/></g>`,
		"fallback": "withicons-bauhaus:whistle",
	});
}

export default Component;
