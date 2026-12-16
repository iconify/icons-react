import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gjfp-kbxd.css';
import '../../css/f/fgy8c7p-k.css';
import '../../css/f/fz5-occ6b.css';
import '../../css/t/tp7t1acre.css';
import '../../css/m/musrxybyj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gjfp-kbxd wm-k"/><path class="fgy8c7p-k wm-k"/><path class="fz5-occ6b wm-a"/><path class="tp7t1acre wm-a"/><path class="musrxybyj wm-shine"/></g>`,
		"fallback": "withicons:chili-duo",
	});
}

export default Component;
