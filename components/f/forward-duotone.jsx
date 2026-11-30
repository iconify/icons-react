import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/znvy6ch8b.css';
import '../../css/q/quy78vbgm.css';
import '../../css/n/nvdxwbubx.css';
import '../../css/t/t7v5ahmne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="znvy6ch8b"/><path class="quy78vbgm"/><path class="nvdxwbubx"/><path class="t7v5ahmne"/></g>`,
		"fallback": "kineticons:forward-duotone",
	});
}

export default Component;
