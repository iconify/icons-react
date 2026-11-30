import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o6hulkb9w.css';
import '../../css/o/o09ly9jhy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="o6hulkb9w"/><path class="o09ly9jhy"/></g>`,
		"fallback": "kubai-line:chart-pie",
	});
}

export default Component;
