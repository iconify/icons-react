import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_fyq4z4x.css';
import '../../css/o/oxhs_p4zw.css';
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
		"content": `<g class="hntgybcog"><path class="g_fyq4z4x"/><path class="oxhs_p4zw"/><path class="skm50jbxj"/><path class="ckmyi-b5d"/></g>`,
		"fallback": "biskit:document-text",
	});
}

export default Component;
