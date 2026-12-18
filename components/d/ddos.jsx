import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yjnhp_-ui.css';
import '../../css/m/mvkactbjm.css';
import '../../css/k/kht6c1mwb.css';
import '../../css/h/howv0zb9j.css';
import '../../css/z/zw7vz8bbh.css';
import '../../css/x/xs3k3xbbx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="yjnhp_-ui"/><line x1="13.5" x2="21" y1="12" y2="12"/><circle class="mvkactbjm"/><circle class="kht6c1mwb"/><line x1="2.75" x2="9.75" y1="5.5" y2="5.5"/><path class="howv0zb9j"/><line x1="2.75" x2="9.75" y1="12" y2="12"/><path class="zw7vz8bbh"/><line x1="2.75" x2="9.75" y1="18.5" y2="18.5"/><path class="xs3k3xbbx"/></g>`,
		"fallback": "nodo:ddos",
	});
}

export default Component;
