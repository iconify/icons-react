import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e9il2vb2i.css';
import '../../css/k/krwgwwbdz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e9il2vb2i"/><path class="krwgwwbdz"/></g>`,
		"fallback": "fmicon:blend-broken",
	});
}

export default Component;
