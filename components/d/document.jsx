import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ckmyi-b5d.css';
import '../../css/s/skm50jbxj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ckmyi-b5d"/><path class="skm50jbxj"/></g>`,
		"fallback": "biskit:document",
	});
}

export default Component;
