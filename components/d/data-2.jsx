import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k1qnhabst.css';
import '../../css/x/x4smfdocb.css';
import '../../css/p/p8m9cta7u.css';
import '../../css/y/ylgjy-mtb.css';
import '../../css/p/pxm31nsma.css';
import '../../css/a/a32ja-bzo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k1qnhabst"/><path class="x4smfdocb"/><path class="p8m9cta7u"/><path class="ylgjy-mtb"/><path class="pxm31nsma"/><path class="a32ja-bzo"/></g>`,
		"fallback": "biskit:data-2",
	});
}

export default Component;
