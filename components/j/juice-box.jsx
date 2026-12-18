import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/ge9i54wnf.css';
import '../../css/w/wserrwy3l.css';
import '../../css/s/s944_acva.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ge9i54wnf"/><line x1="5.5" x2="18.5" y1="11" y2="11"/><path class="wserrwy3l"/><circle class="s944_acva"/></g>`,
		"fallback": "nodo:juice-box",
	});
}

export default Component;
