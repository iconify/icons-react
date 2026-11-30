import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tw67rpbvu.css';
import '../../css/c/c3lq7ii-k.css';
import '../../css/x/xdzp9xbzu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tw67rpbvu"/><path class="c3lq7ii-k"/><path class="xdzp9xbzu"/></g>`,
		"fallback": "kubai-line:ferris-wheel",
	});
}

export default Component;
