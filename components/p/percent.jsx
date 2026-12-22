import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n2zxtn0ru.css';
import '../../css/t/tjo9hcnyo.css';
import '../../css/a/a7rncr5ev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><circle class="n2zxtn0ru"/><circle class="tjo9hcnyo"/><path class="a7rncr5ev"/></g>`,
		"fallback": "struq:percent",
	});
}

export default Component;
