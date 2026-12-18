import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/b/bupkoxb5n.css';
import '../../css/k/k-0tbm1qn.css';
import '../../css/s/szn1zqagl.css';
import '../../css/b/boq1gybhb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="bupkoxb5n"/><path class="k-0tbm1qn"/><path class="szn1zqagl"/><path class="boq1gybhb"/></g>`,
		"fallback": "biskit:pickaxe",
	});
}

export default Component;
