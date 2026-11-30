import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yu-pmqgkw.css';
import '../../css/x/xek-jvkll.css';
import '../../css/s/sgpj2xhzy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yu-pmqgkw"/><path class="xek-jvkll"/><path class="sgpj2xhzy"/></g>`,
		"fallback": "kubai-line:fireplace",
	});
}

export default Component;
