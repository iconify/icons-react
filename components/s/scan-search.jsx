import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sg2fedcps.css';
import '../../css/o/of_a1_v_p.css';
import '../../css/j/j1v_2de8o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sg2fedcps"/><path class="of_a1_v_p"/><path class="j1v_2de8o"/></g>`,
		"fallback": "kubai-line:scan-search",
	});
}

export default Component;
