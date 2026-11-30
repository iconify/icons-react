import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cu7smv4ue.css';
import '../../css/n/nkhnafjtg.css';
import '../../css/x/xf6dbrb4g.css';
import '../../css/w/weddopsmh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cu7smv4ue"/><path class="nkhnafjtg"/><path class="xf6dbrb4g"/><path class="weddopsmh"/></g>`,
		"fallback": "kubai-line:globe",
	});
}

export default Component;
