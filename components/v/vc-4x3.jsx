import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xq_fx23tf.css';
import '../../css/s/sjt3-1y4v.css';
import '../../css/l/lra7arbiy.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xq_fx23tf"/><path class="sjt3-1y4v"/><path class="lra7arbiy"/>`,
		"fallback": "flag:vc-4x3",
	});
}

export default Component;
