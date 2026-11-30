import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kda8udrkt.css';
import '../../css/v/vztqdnbbx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kda8udrkt"/><path class="vztqdnbbx"/></g>`,
		"fallback": "kubai-line:snowflake",
	});
}

export default Component;
