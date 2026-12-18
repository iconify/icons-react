import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ogvlbkbxu.css';
import '../../css/z/z-jkz1bgd.css';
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
		"content": `<g class="hntgybcog"><path class="ogvlbkbxu"/><path class="z-jkz1bgd"/><path class="skm50jbxj"/><path class="ckmyi-b5d"/></g>`,
		"fallback": "biskit:document-previous",
	});
}

export default Component;
