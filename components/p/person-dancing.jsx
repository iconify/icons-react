import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e82mzqb_x.css';
import '../../css/j/jm5tbub9i.css';
import '../../css/p/pqdavpbfz.css';
import '../../css/d/dho05gwtv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><circle class="e82mzqb_x"/><path class="jm5tbub9i"/><path class="pqdavpbfz"/><path class="dho05gwtv wm-a"/></g>`,
		"fallback": "withicons:person-dancing",
	});
}

export default Component;
