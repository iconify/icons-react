import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f81id_79j.css';
import '../../css/e/en97ckham.css';
import '../../css/e/ei-b2bb3q.css';
import '../../css/d/djevpnz2v.css';
import '../../css/j/j6owi8box.css';
import '../../css/m/mo5ku-bhq.css';
import '../../css/y/y3gmpcuar.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f81id_79j"/><path class="en97ckham"/><path class="ei-b2bb3q"/><path class="djevpnz2v"/><path class="j6owi8box"/><path class="mo5ku-bhq"/><path class="y3gmpcuar"/></g>`,
		"fallback": "kineticons:shape-subtract-filled",
	});
}

export default Component;
