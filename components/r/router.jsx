import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tm4183bhn.css';
import '../../css/w/w65ay8btk.css';
import '../../css/r/ral17bc1j.css';
import '../../css/o/o33jl0bqr.css';
import '../../css/y/yk4-p3bte.css';
import '../../css/k/kq21zbbkj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="tm4183bhn"/><path class="w65ay8btk"/><path class="ral17bc1j"/><path class="o33jl0bqr"/><path class="yk4-p3bte"/><path class="kq21zbbkj"/></g>`,
		"fallback": "kubai-line:router",
	});
}

export default Component;
