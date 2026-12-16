import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ypih0ybee.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t3erilb4u.css';
import '../../css/d/d_tga5btx.css';
import '../../css/b/b9_kkgmbd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary ypih0ybee"/><g class="dt0cm9dhy primary"><path class="t3erilb4u"/><path class="d_tga5btx"/><path class="b9_kkgmbd"/></g>`,
		"fallback": "iconaut:clock-fast-duo",
	});
}

export default Component;
