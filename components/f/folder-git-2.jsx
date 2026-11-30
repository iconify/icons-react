import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r5qicdcsm.css';
import '../../css/w/wjl-5kbwl.css';
import '../../css/q/qxl08db2j.css';
import '../../css/d/dq6xx6blx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="r5qicdcsm"/><path class="wjl-5kbwl"/><path class="qxl08db2j"/><path class="dq6xx6blx"/></g>`,
		"fallback": "kineticons:folder-git-2",
	});
}

export default Component;
