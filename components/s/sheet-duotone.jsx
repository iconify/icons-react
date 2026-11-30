import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/n/n81b6abww.css';
import '../../css/k/ktrqk3b9j.css';
import '../../css/j/jou4dqbrm.css';
import '../../css/g/gkzwtg55q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="n81b6abww"/><path class="ktrqk3b9j"/><path class="jou4dqbrm"/><path class="gkzwtg55q"/></g>`,
		"fallback": "kineticons:sheet-duotone",
	});
}

export default Component;
