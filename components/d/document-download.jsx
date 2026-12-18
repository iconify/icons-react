import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h1q120bim.css';
import '../../css/z/zoi56mtsx.css';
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
		"content": `<g class="hntgybcog"><path class="h1q120bim"/><path class="zoi56mtsx"/><path class="skm50jbxj"/><path class="ckmyi-b5d"/></g>`,
		"fallback": "biskit:document-download",
	});
}

export default Component;
