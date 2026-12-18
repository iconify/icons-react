import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/srkx9mfqx.css';
import '../../css/e/ee9yz7bqo.css';
import '../../css/v/vkshp7foe.css';
import '../../css/w/wxjgntb5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="srkx9mfqx"/><line x1="3" x2="21" y1="12.5" y2="12.5"/><rect class="ee9yz7bqo"/><line x1="7" x2="10" y1="18.25" y2="18.25"/><circle class="vkshp7foe"/><circle class="wxjgntb5f"/></g>`,
		"fallback": "nodo:docking-station",
	});
}

export default Component;
