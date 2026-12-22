import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fxyn1lntg.css';
import '../../css/c/c25vj4bra.css';
import '../../css/i/i-cnmkbmf.css';
import '../../css/q/qzli1t-dn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="fxyn1lntg"/><path class="c25vj4bra"/><path class="i-cnmkbmf"/><path class="qzli1t-dn"/></g>`,
		"fallback": "kubai-line:wink",
	});
}

export default Component;
