import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lgj0nhbim.css';
import '../../css/d/dvt7o1bcw.css';
import '../../css/t/tyl8oxd0n.css';
import '../../css/v/vpvqwixzg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lgj0nhbim"/><path class="dvt7o1bcw"/><path class="tyl8oxd0n"/><path class="vpvqwixzg"/></g>`,
		"fallback": "kubai-line:container",
	});
}

export default Component;
