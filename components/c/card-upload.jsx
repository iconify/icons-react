import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/feo0iu1bl.css';
import '../../css/s/s7ohnhblw.css';
import '../../css/n/nspg68tbq.css';
import '../../css/t/t1zhfnb_q.css';
import '../../css/e/e9onpxb4g.css';
import '../../css/b/b5-ziqb9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="feo0iu1bl"/><path class="s7ohnhblw"/><path class="nspg68tbq"/><path class="t1zhfnb_q"/><path class="e9onpxb4g"/><path class="b5-ziqb9z"/></g>`,
		"fallback": "biskit:card-upload",
	});
}

export default Component;
