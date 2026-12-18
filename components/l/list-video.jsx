import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/onfzao37n.css';
import '../../css/h/hz7yoem3i.css';
import '../../css/c/cs_7ljk8p.css';
import '../../css/l/la_5fsbiu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="onfzao37n"/><path class="hz7yoem3i"/><path class="cs_7ljk8p"/><path class="la_5fsbiu"/></g>`,
		"fallback": "kubai-line:list-video",
	});
}

export default Component;
