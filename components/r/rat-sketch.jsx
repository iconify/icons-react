import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/hvborprnc.css';
import '../../css/k/kmy6gn7qp.css';
import '../../css/g/grqyr59ag.css';
import '../../css/g/g7uh5jbgi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="hvborprnc"/><path class="kmy6gn7qp wm-a"/><path class="grqyr59ag wm-k"/><path class="g7uh5jbgi wm-a"/></g>`,
		"fallback": "withicons:rat-sketch",
	});
}

export default Component;
