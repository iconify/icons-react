import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f9nw6xafm.css';
import '../../css/i/iqbwgjbld.css';
import '../../css/v/vuoo4wbpc.css';
import '../../css/j/jdo1aktcz.css';
import '../../css/u/ucs7_ohzj.css';
import '../../css/n/nhkmb1xwr.css';
import '../../css/g/g5fcbqbnu.css';
import '../../css/d/d8gak3o_m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f9nw6xafm"/><path class="iqbwgjbld"/><path class="vuoo4wbpc"/><path class="jdo1aktcz"/><path class="ucs7_ohzj"/><path class="nhkmb1xwr"/><path class="g5fcbqbnu"/><path class="d8gak3o_m"/></g>`,
		"fallback": "kineticons:clock-arrow-right-duotone",
	});
}

export default Component;
