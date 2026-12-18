import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cw36_6mco.css';
import '../../css/u/ujw7okbkd.css';
import '../../css/x/xxqnyfbjp.css';
import '../../css/b/bt7p5zbzt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cw36_6mco"/><circle class="ujw7okbkd"/><circle class="xxqnyfbjp"/><circle class="bt7p5zbzt"/></g>`,
		"fallback": "nodo:chart-bubble",
	});
}

export default Component;
