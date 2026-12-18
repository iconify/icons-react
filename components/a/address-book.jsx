import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qbm9ivblo.css';
import '../../css/k/klkzuyb8n.css';
import '../../css/a/ahudp3b3a.css';
import '../../css/n/niybcgcgj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="qbm9ivblo"/><path class="klkzuyb8n"/><circle class="ahudp3b3a"/><path class="niybcgcgj"/></g>`,
		"fallback": "nodo:address-book",
	});
}

export default Component;
