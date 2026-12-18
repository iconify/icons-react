import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y4f96p8po.css';
import '../../css/m/m_8s6ib6w.css';
import '../../css/s/sd90bmboi.css';
import '../../css/g/guf39qhld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="y4f96p8po"/><line x1="6.5" x2="6.5" y1="13.5" y2="15.5"/><line x1="10.5" x2="10.5" y1="13.5" y2="15.5"/><path class="m_8s6ib6w"/><circle class="sd90bmboi"/><circle class="guf39qhld"/></g>`,
		"fallback": "nodo:multi-agent",
	});
}

export default Component;
