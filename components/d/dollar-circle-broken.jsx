import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/eq5wogbai.css';
import '../../css/l/l7bia5acn.css';
import '../../css/n/npexi2b6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="eq5wogbai"/><path class="l7bia5acn"/><path class="npexi2b6w"/></g>`,
		"fallback": "fmicon:dollar-circle-broken",
	});
}

export default Component;
