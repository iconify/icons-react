import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/amjgkacda.css';
import '../../css/f/fqolf2ber.css';
import '../../css/k/k1uo7ob9t.css';
import '../../css/s/svmrnc-5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="amjgkacda"/><path class="fqolf2ber"/><path class="k1uo7ob9t"/><path class="svmrnc-5q"/></g>`,
		"fallback": "kubai-line:message-square",
	});
}

export default Component;
