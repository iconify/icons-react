import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fjnqu9-vo.css';
import '../../css/o/o-gn4eb9w.css';
import '../../css/t/tk24orb7h.css';
import '../../css/y/yle-khbyh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fjnqu9-vo"/><path class="o-gn4eb9w"/><path class="tk24orb7h"/><path class="yle-khbyh"/></g>`,
		"fallback": "biskit:shopping-cart-2",
	});
}

export default Component;
