import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/ss0ptibmb.css';
import '../../css/w/wrz52cqvt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ss0ptibmb"/><path class="wrz52cqvt"/></g>`,
		"fallback": "kubai-line:chart-radar",
	});
}

export default Component;
