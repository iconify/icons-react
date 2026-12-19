import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kaneucc_s.css';
import '../../css/v/v3dl4wbol.css';
import '../../css/x/xcja4qb9i.css';
import '../../css/q/q9be_p_mu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kaneucc_s"/><path class="v3dl4wbol"/><path class="xcja4qb9i"/><path class="q9be_p_mu"/></g>`,
		"fallback": "fmicon:textalign-justifycenter-twotone",
	});
}

export default Component;
