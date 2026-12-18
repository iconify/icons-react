import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bmqxagb9u.css';
import '../../css/f/f7mar0ucc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bmqxagb9u"/><path class="f7mar0ucc"/></g>`,
		"fallback": "nodo:foam-roller",
	});
}

export default Component;
