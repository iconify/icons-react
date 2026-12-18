import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jzug4_b7i.css';
import '../../css/m/mvnzfm55i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jzug4_b7i"/><path class="mvnzfm55i"/></g>`,
		"fallback": "biskit:cloud-sun",
	});
}

export default Component;
