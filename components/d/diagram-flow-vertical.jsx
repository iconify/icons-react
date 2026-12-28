import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nibztwb1l.css';
import '../../css/w/we7mh4bsh.css';
import '../../css/h/h4g79k8ez.css';
import '../../css/a/ajvw6i69r.css';
import '../../css/v/vcdy4yblx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nibztwb1l"/><path class="we7mh4bsh"/><path class="h4g79k8ez"/><path class="ajvw6i69r"/><path class="vcdy4yblx"/></g>`,
		"fallback": "kubai-line:diagram-flow-vertical",
	});
}

export default Component;
