import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nrailjb_u.css';
import '../../css/a/a1dl_1bsj.css';
import '../../css/t/t1xzlsbxc.css';
import '../../css/b/bk5rvp4fk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nrailjb_u"/><path class="a1dl_1bsj"/><path class="t1xzlsbxc"/><path class="bk5rvp4fk"/></g>`,
		"fallback": "fmicon:menu-settings-outline",
	});
}

export default Component;
