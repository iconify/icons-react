import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dsgpp3dys.css';
import '../../css/b/bzyxrzbad.css';
import '../../css/g/gvfjfugrd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dsgpp3dys"/><path class="bzyxrzbad"/><path class="gvfjfugrd"/></g>`,
		"fallback": "kubai-line:binoculars",
	});
}

export default Component;
