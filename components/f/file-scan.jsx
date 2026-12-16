import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/x7rvucc_d.css';
import '../../css/n/ndbpsyb6z.css';
import '../../css/c/cn47hmbjp.css';
import '../../css/c/cbg8tvxai.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow x7rvucc_d"/><path class="ndbpsyb6z wm-shadow"/><path class="cn47hmbjp"/><path class="cbg8tvxai"/></g>`,
		"fallback": "withicons-brutal:file-scan",
	});
}

export default Component;
