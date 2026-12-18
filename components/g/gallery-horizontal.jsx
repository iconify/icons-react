import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l09jnm_qa.css';
import '../../css/v/vhpg3km0f.css';
import '../../css/l/lue-90bvu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="l09jnm_qa"/><path class="vhpg3km0f"/><path class="lue-90bvu"/></g>`,
		"fallback": "kubai-line:gallery-horizontal",
	});
}

export default Component;
