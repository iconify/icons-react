import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kus4tfbxp.css';
import '../../css/k/k0j0csbnh.css';
import '../../css/y/ya7wy4bqx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kus4tfbxp"/><path class="k0j0csbnh"/><path class="ya7wy4bqx"/></g>`,
		"fallback": "biskit:creative-commons",
	});
}

export default Component;
