import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aoeisubpo.css';
import '../../css/h/h8es6izsa.css';
import '../../css/t/to9rd8bqg.css';
import '../../css/o/osi1uxizq.css';
import '../../css/t/torllqb6l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="aoeisubpo"/><path class="h8es6izsa"/><path class="to9rd8bqg"/><path class="osi1uxizq"/><path class="h8es6izsa"/><path class="torllqb6l"/><path class="to9rd8bqg"/></g>`,
		"fallback": "kineticons:clipboard-edit-duotone",
	});
}

export default Component;
