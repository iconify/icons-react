import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o0e00-b2f.css';
import '../../css/d/d6jc_y31t.css';
import '../../css/c/ce5b6prym.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o0e00-b2f"/><path class="d6jc_y31t"/><path class="ce5b6prym"/></g>`,
		"fallback": "fmicon:danger-twotone",
	});
}

export default Component;
