import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kbcxhobmf.css';
import '../../css/i/i608u_blj.css';
import '../../css/f/fdt-obbsa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kbcxhobmf"/><path class="i608u_blj"/><path class="fdt-obbsa"/></g>`,
		"fallback": "fmicon:rotate-right-broken",
	});
}

export default Component;
