import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o7vk70y4k.css';
import '../../css/d/d6ztiabgt.css';
import '../../css/e/eb1g3ubjt.css';
import '../../css/h/h4_8q6y4i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o7vk70y4k"/><circle class="d6ztiabgt"/><line x1="17.75" x2="13.25" y1="8.5" y2="15.5"/><circle class="eb1g3ubjt"/><circle class="h4_8q6y4i"/></g>`,
		"fallback": "nodo:sale-tag",
	});
}

export default Component;
