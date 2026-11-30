import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ywfa-8bzf.css';
import '../../css/d/dvt7o1bcw.css';
import '../../css/s/s77txxgmt.css';
import '../../css/s/suiofww3s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ywfa-8bzf"/><path class="dvt7o1bcw"/><path class="s77txxgmt"/><path class="suiofww3s"/></g>`,
		"fallback": "kubai-line:kanban",
	});
}

export default Component;
