import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z3yw-2cww.css';
import '../../css/b/bin3bjb8z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z3yw-2cww"/><line x1="12.75" x2="14" y1="11.25" y2="10"/><circle class="bin3bjb8z"/><line x1="14.38" x2="13.32" y1="5.38" y2="4.32"/><line x1="16.5" x2="16.5" y1="4.5" y2="3"/><line x1="18.62" x2="19.68" y1="5.38" y2="4.32"/><line x1="19.5" x2="21" y1="7.5" y2="7.5"/><line x1="18.62" x2="19.68" y1="9.62" y2="10.68"/></g>`,
		"fallback": "nodo:laser-pointer",
	});
}

export default Component;
