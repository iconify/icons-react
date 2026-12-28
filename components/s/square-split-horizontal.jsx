import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/da_it5yta.css';
import '../../css/y/yt1fzmb9i.css';
import '../../css/l/lxqdbpbzn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="da_it5yta"/><path class="yt1fzmb9i"/><path class="lxqdbpbzn"/></g>`,
		"fallback": "kubai-line:square-split-horizontal",
	});
}

export default Component;
