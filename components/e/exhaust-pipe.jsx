import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w99elqbuh.css';
import '../../css/z/z12gm0vgq.css';
import '../../css/k/k9fgr8b8h.css';
import '../../css/k/klioc801k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w99elqbuh"/><line x1="13.79" x2="17.19" y1="17.25" y2="17.25"/><circle class="z12gm0vgq"/><circle class="k9fgr8b8h"/><line x1="9.73" x2="7.5" y1="16.61" y2="16.61"/><path class="klioc801k"/></g>`,
		"fallback": "nodo:exhaust-pipe",
	});
}

export default Component;
