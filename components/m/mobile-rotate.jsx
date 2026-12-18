import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b59khdjgr.css';
import '../../css/o/o1_mn3b9m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b59khdjgr"/><path class="o1_mn3b9m"/></g>`,
		"fallback": "biskit:mobile-rotate",
	});
}

export default Component;
