import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t_j0sobsp.css';
import '../../css/y/y_fezwb6g.css';
import '../../css/d/dqmbhob0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t_j0sobsp"/><path class="y_fezwb6g"/><path class="dqmbhob0b"/></g>`,
		"fallback": "kubai-line:whole-word",
	});
}

export default Component;
