import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/naxy5_ber.css';
import '../../css/q/qcs5_7bze.css';
import '../../css/p/pwf9-mz2a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="naxy5_ber"/><path class="qcs5_7bze"/><path class="pwf9-mz2a"/></g>`,
		"fallback": "kubai-line:lock",
	});
}

export default Component;
