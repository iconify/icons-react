import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ews2-g7zv.css';
import '../../css/o/ow665qbbv.css';
import '../../css/t/t7mh03lpm.css';
import '../../css/k/kfemzkbxm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ews2-g7zv"/><rect class="ow665qbbv"/><rect class="t7mh03lpm"/><path class="kfemzkbxm"/></g>`,
		"fallback": "nodo:binary",
	});
}

export default Component;
