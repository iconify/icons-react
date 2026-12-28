import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sks55tx5i.css';
import '../../css/b/bgw87wewg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sks55tx5i"/><path class="bgw87wewg"/></g>`,
		"fallback": "tabler:waves-3-down",
	});
}

export default Component;
