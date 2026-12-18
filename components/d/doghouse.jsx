import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ubfrjfz-f.css';
import '../../css/y/yw0i5abcf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ubfrjfz-f"/><path class="yw0i5abcf"/><line x1="10" x2="14" y1="9.75" y2="9.75"/></g>`,
		"fallback": "nodo:doghouse",
	});
}

export default Component;
