import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g4xs6ib7g.css';
import '../../css/b/b9afd49hd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g4xs6ib7g"/><line x1="4.95" x2="11.05" y1="14.5" y2="14.5"/><line x1="15.5" x2="15.5" y1="4.5" y2="19.5"/><circle class="b9afd49hd"/></g>`,
		"fallback": "nodo:alphabet",
	});
}

export default Component;
