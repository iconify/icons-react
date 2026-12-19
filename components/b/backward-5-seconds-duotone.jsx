import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/agbujlbhd.css';
import '../../css/s/sy29t6bvw.css';
import '../../css/j/j9tjkwb6n.css';
import '../../css/q/qyw2v9bnx.css';
import '../../css/s/stsn3q2_z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="agbujlbhd"/><path class="sy29t6bvw"/></g><path class="j9tjkwb6n"/><path class="qyw2v9bnx"/><path class="stsn3q2_z"/></g>`,
		"fallback": "fmicon:backward-5-seconds-duotone",
	});
}

export default Component;
