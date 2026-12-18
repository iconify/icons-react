import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xbimu0bav.css';
import '../../css/r/rzcskettu.css';
import '../../css/q/qt10mybnb.css';
import '../../css/r/r-086cbld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xbimu0bav"/><path class="rzcskettu"/><path class="qt10mybnb"/><path class="r-086cbld"/></g>`,
		"fallback": "kubai-line:user-round-x",
	});
}

export default Component;
