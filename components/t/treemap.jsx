import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htm9gf6af.css';
import '../../css/c/ch1elnjew.css';
import '../../css/m/ma83kobav.css';
import '../../css/g/gq83wu0js.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="htm9gf6af"/><path class="ch1elnjew"/><path class="ma83kobav"/><path class="gq83wu0js"/></g>`,
		"fallback": "kubai-line:treemap",
	});
}

export default Component;
