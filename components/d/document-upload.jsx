import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zgubx-bol.css';
import '../../css/y/y2ox0_b7v.css';
import '../../css/s/skm50jbxj.css';
import '../../css/c/ckmyi-b5d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zgubx-bol"/><path class="y2ox0_b7v"/><path class="skm50jbxj"/><path class="ckmyi-b5d"/></g>`,
		"fallback": "biskit:document-upload",
	});
}

export default Component;
