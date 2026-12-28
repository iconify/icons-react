import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/opf3fub3p.css';
import '../../css/n/n6giloudl.css';
import '../../css/r/r-086cbld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="opf3fub3p"/><path class="n6giloudl"/><path class="r-086cbld"/></g>`,
		"fallback": "kubai-line:archive-x",
	});
}

export default Component;
