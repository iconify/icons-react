import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s5gcqbvfp.css';
import '../../css/k/kod_f7g-r.css';
import '../../css/q/qhzthpipn.css';
import '../../css/l/lw7hz0mpw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s5gcqbvfp"/><path class="kod_f7g-r"/><path class="qhzthpipn"/><path class="lw7hz0mpw"/></g>`,
		"fallback": "kubai-line:satellite-dish",
	});
}

export default Component;
