import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/h/h7bcztycq.css';
import '../../css/z/zs_bupb3z.css';
import '../../css/o/o176t0_3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="h7bcztycq"/><path class="zs_bupb3z"/><path class="o176t0_3q"/></g>`,
		"fallback": "kineticons:square-asterisk-duotone",
	});
}

export default Component;
