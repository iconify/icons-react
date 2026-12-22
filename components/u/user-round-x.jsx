import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ux41od5te.css';
import '../../css/r/rzcskettu.css';
import '../../css/w/waa0h5bqo.css';
import '../../css/r/r-086cbld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ux41od5te"/><path class="rzcskettu"/><path class="waa0h5bqo"/><path class="r-086cbld"/></g>`,
		"fallback": "kubai-line:user-round-x",
	});
}

export default Component;
