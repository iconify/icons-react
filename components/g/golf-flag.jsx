import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xs8mb5bzy.css';
import '../../css/v/vdu4nqrfr.css';
import '../../css/z/z4653xtox.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xs8mb5bzy"/><path class="vdu4nqrfr"/><path class="z4653xtox"/></g>`,
		"fallback": "kubai-line:golf-flag",
	});
}

export default Component;
