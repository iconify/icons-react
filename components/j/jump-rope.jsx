import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dz_n6ykjw.css';
import '../../css/w/wjfk7ravc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dz_n6ykjw"/><path class="wjfk7ravc"/></g>`,
		"fallback": "kubai-line:jump-rope",
	});
}

export default Component;
