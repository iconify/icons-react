import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t9nlojbqf.css';
import '../../css/n/n3ruv2bqm.css';
import '../../css/g/gfh-clbds.css';
import '../../css/u/ujzqgabrc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t9nlojbqf"/><path class="n3ruv2bqm"/><path class="gfh-clbds"/><path class="ujzqgabrc"/></g>`,
		"fallback": "biskit:layout-bento",
	});
}

export default Component;
