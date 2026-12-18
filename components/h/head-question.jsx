import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m_vrdeb4a.css';
import '../../css/b/b7frp4lvj.css';
import '../../css/p/p9aisw47j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m_vrdeb4a"/><path class="b7frp4lvj"/><circle class="p9aisw47j"/></g>`,
		"fallback": "nodo:head-question",
	});
}

export default Component;
