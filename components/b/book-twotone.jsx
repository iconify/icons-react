import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jui492bde.css';
import '../../css/m/maypgpb1e.css';
import '../../css/i/iwb-cqb_s.css';
import '../../css/u/u1vvggbza.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jui492bde"/><path class="maypgpb1e"/><path class="iwb-cqb_s"/><path class="u1vvggbza"/></g>`,
		"fallback": "fmicon:book-twotone",
	});
}

export default Component;
