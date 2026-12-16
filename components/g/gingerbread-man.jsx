import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/j/joardtbbe.css';
import '../../css/u/ugx87ubwf.css';
import '../../css/f/fkph_wbgl.css';
import '../../css/m/mry-dqbqe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="joardtbbe wm-shadow"/><path class="ugx87ubwf wm-shadow"/><path class="fkph_wbgl"/><path class="mry-dqbqe"/></g>`,
		"fallback": "withicons-brutal:gingerbread-man",
	});
}

export default Component;
