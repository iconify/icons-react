import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k3c5_n-7r.css';
import '../../css/p/p6d4dpb5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k3c5_n-7r"/><path class="p6d4dpb5f"/></g>`,
		"fallback": "fmicon:eye-twotone",
	});
}

export default Component;
