import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/m/mf24v3b9v.css';
import '../../css/l/l0-11rbmr.css';
import '../../css/r/r9ftplb1u.css';
import '../../css/g/g-kmxqb-l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="mf24v3b9v"/><path class="l0-11rbmr"/><path class="r9ftplb1u"/><path class="g-kmxqb-l"/><path class="irrffbcbq"/></g>`,
		"fallback": "kineticons:contact-duotone",
	});
}

export default Component;
