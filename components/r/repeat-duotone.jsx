import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/ddaze7_8q.css';
import '../../css/g/g84fvxbbe.css';
import '../../css/z/zsvy6bcqf.css';
import '../../css/j/jc7-unb4g.css';
import '../../css/d/dz7tpbbts.css';
import '../../css/k/kk0-csx8q.css';
import '../../css/g/gb_dnfwpz.css';
import '../../css/z/ze_zgdbna.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ddaze7_8q"/><path class="g84fvxbbe"/><path class="zsvy6bcqf"/><path class="jc7-unb4g"/><path class="dz7tpbbts"/><path class="kk0-csx8q"/><path class="gb_dnfwpz"/><path class="ze_zgdbna"/></g>`,
		"fallback": "kineticons:repeat-duotone",
	});
}

export default Component;
