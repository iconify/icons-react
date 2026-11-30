import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ymjxwdbyw.css';
import '../../css/x/xk-_hgzin.css';
import '../../css/h/hm6pfobbc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ymjxwdbyw"/><path class="xk-_hgzin"/><path class="hm6pfobbc"/></g>`,
		"fallback": "kubai-line:shield-search",
	});
}

export default Component;
