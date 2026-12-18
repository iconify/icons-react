import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w76f7jb3f.css';
import '../../css/m/mjrk--9jt.css';
import '../../css/h/hk4_ptb-x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w76f7jb3f"/><line x1="2.75" x2="18.25" y1="10.5" y2="10.5"/><path class="mjrk--9jt"/><circle class="hk4_ptb-x"/><line x1="14.85" x2="20.15" y1="14.85" y2="20.15"/></g>`,
		"fallback": "nodo:geo-block",
	});
}

export default Component;
