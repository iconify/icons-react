import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cvdxvioxm.css';
import '../../css/l/ltpk4vtrt.css';
import '../../css/n/n-om-ccpu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cvdxvioxm"/><path class="ltpk4vtrt"/><path class="n-om-ccpu"/></g>`,
		"fallback": "fmicon:user-square-broken",
	});
}

export default Component;
