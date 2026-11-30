import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sx1s6ho_a.css';
import '../../css/o/o-lrzi39s.css';
import '../../css/t/taq9etbwy.css';
import '../../css/r/r-086cbld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sx1s6ho_a"/><path class="o-lrzi39s"/><path class="taq9etbwy"/><path class="r-086cbld"/></g>`,
		"fallback": "kubai-line:user-round-x",
	});
}

export default Component;
