import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zf5km8q_i.css';
import '../../css/k/kugbxkmug.css';
import '../../css/o/os3embb1k.css';
import '../../css/b/bpz_jw8yc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zf5km8q_i"/><path class="kugbxkmug"/><path class="zf5km8q_i"/><path class="kugbxkmug"/><path class="os3embb1k"/><path class="bpz_jw8yc"/></g>`,
		"fallback": "kineticons:pills-duotone",
	});
}

export default Component;
