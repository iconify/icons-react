import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yeh3lkbxm.css';
import '../../css/k/kak11ccsf.css';
import '../../css/a/aptyi86hr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yeh3lkbxm"/><path class="kak11ccsf"/><path class="aptyi86hr"/></g>`,
		"fallback": "nodo:backup",
	});
}

export default Component;
