import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/my_xd8bea.css';
import '../../css/n/n73pbuwgr.css';
import '../../css/a/apiw5qbyf.css';
import '../../css/k/k3q5k9c3e.css';
import '../../css/d/d_6cxy7fp.css';
import '../../css/r/r7dkfinld.css';
import '../../css/l/l4ex_ybmo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="my_xd8bea"/><path class="n73pbuwgr"/><path class="apiw5qbyf"/><path class="k3q5k9c3e"/><path class="d_6cxy7fp"/><path class="r7dkfinld"/><path class="l4ex_ybmo"/><path class="n73pbuwgr"/><path class="apiw5qbyf"/></g>`,
		"fallback": "kineticons:database-search-duotone",
	});
}

export default Component;
