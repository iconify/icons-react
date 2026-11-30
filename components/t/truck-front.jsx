import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lq9q92bmg.css';
import '../../css/g/g9px5kbya.css';
import '../../css/s/s8lzxi75b.css';
import '../../css/z/zam_xccuo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="lq9q92bmg"/><path class="g9px5kbya"/><path class="s8lzxi75b"/><path class="zam_xccuo"/></g>`,
		"fallback": "kubai-line:truck-front",
	});
}

export default Component;
