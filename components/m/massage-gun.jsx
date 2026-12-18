import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dmfpcwb1p.css';
import '../../css/u/uhp5qqmnk.css';
import '../../css/u/u4zbk5boo.css';
import '../../css/p/pygfjxizf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dmfpcwb1p"/><path class="uhp5qqmnk"/><line x1="6.75" x2="8.5" y1="7.5" y2="7.5"/><circle class="u4zbk5boo"/><circle class="pygfjxizf"/></g>`,
		"fallback": "nodo:massage-gun",
	});
}

export default Component;
