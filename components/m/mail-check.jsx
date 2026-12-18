import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fcay35dff.css';
import '../../css/o/oj_ni1jof.css';
import '../../css/a/a1e46vbik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fcay35dff"/><path class="oj_ni1jof"/><path class="a1e46vbik"/></g>`,
		"fallback": "biskit:mail-check",
	});
}

export default Component;
