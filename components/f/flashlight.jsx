import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y5nk4v5zj.css';
import '../../css/w/wfl097btd.css';
import '../../css/e/ezoni4bpi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y5nk4v5zj"/><path class="wfl097btd"/><path class="ezoni4bpi"/></g>`,
		"fallback": "kubai-line:flashlight",
	});
}

export default Component;
