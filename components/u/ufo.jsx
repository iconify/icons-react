import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k3-higoqu.css';
import '../../css/b/bgkd0obdy.css';
import '../../css/g/gru9dnplp.css';
import '../../css/m/mvj9hxb9h.css';
import '../../css/h/h4wv30brt.css';
import '../../css/x/x0yyesb0a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k3-higoqu"/><path class="bgkd0obdy"/><circle class="gru9dnplp"/><circle class="mvj9hxb9h"/><circle class="h4wv30brt"/><path class="x0yyesb0a"/></g>`,
		"fallback": "nodo:ufo",
	});
}

export default Component;
