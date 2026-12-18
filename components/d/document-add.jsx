import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sd7n44oyp.css';
import '../../css/c/ckmyi-b5d.css';
import '../../css/w/w2t-bhbtj.css';
import '../../css/x/xorv28b_h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sd7n44oyp"/><path class="ckmyi-b5d"/><path class="w2t-bhbtj"/><path class="xorv28b_h"/></g>`,
		"fallback": "biskit:document-add",
	});
}

export default Component;
