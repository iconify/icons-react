import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/c/cubzhibml.css';
import '../../css/y/yq_ex5bwt.css';
import '../../css/b/b5b2fkpyl.css';
import '../../css/q/qlo_yxrwv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="cubzhibml wm-shadow"/><path class="yq_ex5bwt"/><path class="b5b2fkpyl"/><path class="qlo_yxrwv"/></g>`,
		"fallback": "withicons-retro:trumpet",
	});
}

export default Component;
