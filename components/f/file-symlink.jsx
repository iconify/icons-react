import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vp3_m3b5w.css';
import '../../css/b/balbr1bpo.css';
import '../../css/a/a_qb37bgk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vp3_m3b5w"/><path class="balbr1bpo wm-a"/><path class="a_qb37bgk wm-a"/></g>`,
		"fallback": "withicons:file-symlink",
	});
}

export default Component;
