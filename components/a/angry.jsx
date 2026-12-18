import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n9cn84zpn.css';
import '../../css/k/k4j-du_0t.css';
import '../../css/s/s-ik3l_ki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n9cn84zpn"/><path class="k4j-du_0t"/><path class="s-ik3l_ki"/></g>`,
		"fallback": "kubai-line:angry",
	});
}

export default Component;
