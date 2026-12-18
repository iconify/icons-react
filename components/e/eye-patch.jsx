import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xglklabzt.css';
import '../../css/n/n4cgbkbig.css';
import '../../css/x/xdy-4pivi.css';
import '../../css/u/up9bc5b1r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="xglklabzt"/><path class="n4cgbkbig"/><line x1="11.5" x2="16" y1="8.5" y2="4.5"/><circle class="xdy-4pivi"/><path class="up9bc5b1r"/></g>`,
		"fallback": "nodo:eye-patch",
	});
}

export default Component;
