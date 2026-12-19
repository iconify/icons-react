import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kgboqa7fa.css';
import '../../css/l/l9cmlybfp.css';
import '../../css/s/spzkyijxm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kgboqa7fa"/><path class="l9cmlybfp"/><path class="spzkyijxm"/></g>`,
		"fallback": "fmicon:creative-commons-twotone",
	});
}

export default Component;
