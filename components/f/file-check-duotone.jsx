import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d4mqugb5b.css';
import '../../css/f/f65r0inkw.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/o/on0vjcb_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d4mqugb5b"/><path class="f65r0inkw"/><path class="boz1ay-3b"/><path class="on0vjcb_v"/></g>`,
		"fallback": "kineticons:file-check-duotone",
	});
}

export default Component;
