import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/grvcv-k1g.css';
import '../../css/a/amggx2ury.css';
import '../../css/j/jbhbu5bfa.css';
import '../../css/v/v6z-7cf5e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="grvcv-k1g"/><path class="amggx2ury"/><path class="jbhbu5bfa"/><path class="v6z-7cf5e"/></g>`,
		"fallback": "kubai-line:carrot",
	});
}

export default Component;
