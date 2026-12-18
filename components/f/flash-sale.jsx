import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o7vk70y4k.css';
import '../../css/d/d6ztiabgt.css';
import '../../css/d/dc3wa__oo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o7vk70y4k"/><circle class="d6ztiabgt"/><path class="dc3wa__oo"/></g>`,
		"fallback": "nodo:flash-sale",
	});
}

export default Component;
