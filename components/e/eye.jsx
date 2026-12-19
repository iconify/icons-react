import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qvuzmbb9m.css';
import '../../css/p/p6d4dpb5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qvuzmbb9m"/><path class="p6d4dpb5f"/></g>`,
		"fallback": "fmicon:eye",
	});
}

export default Component;
