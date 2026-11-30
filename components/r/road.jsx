import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hcmj5-b-c.css';
import '../../css/o/om2t2obtj.css';
import '../../css/n/n2gvm_fxm.css';
import '../../css/k/kp-o-2yvn.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hcmj5-b-c"/><path class="om2t2obtj"/><path class="n2gvm_fxm"/><path class="kp-o-2yvn"/></g>`,
		"fallback": "kubai-duotone:road",
	});
}

export default Component;
