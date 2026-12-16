import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/p/pei-eibcg.css';
import '../../css/o/ovdl41f5a.css';
import '../../css/t/t35-zwj7h.css';
import '../../css/v/v_x59if2z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="pei-eibcg wm-k"/><path class="ovdl41f5a wm-a"/><path class="t35-zwj7h"/><path class="v_x59if2z"/></g>`,
		"fallback": "withicons-bauhaus:violin",
	});
}

export default Component;
