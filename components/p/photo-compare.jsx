import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m4grpta3n.css';
import '../../css/u/uwckoob9p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m4grpta3n"/><path class="uwckoob9p"/></g>`,
		"fallback": "tabler:photo-compare",
	});
}

export default Component;
