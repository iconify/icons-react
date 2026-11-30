import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b_vr8ubug.css';
import '../../css/o/o9hme7b6q.css';
import '../../css/o/oirlowqoy.css';
import '../../css/q/q6v2wsboi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="b_vr8ubug"/><path class="o9hme7b6q"/><path class="oirlowqoy"/><path class="q6v2wsboi"/></g>`,
		"fallback": "kubai-line:folder-kanban",
	});
}

export default Component;
