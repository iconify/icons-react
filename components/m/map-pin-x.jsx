import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x8pvnwt0s.css';
import '../../css/d/df3jekbck.css';
import '../../css/r/r-086cbld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="x8pvnwt0s"/><path class="df3jekbck"/><path class="r-086cbld"/></g>`,
		"fallback": "kubai-line:map-pin-x",
	});
}

export default Component;
