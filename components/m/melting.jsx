import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jh20_-blw.css';
import '../../css/x/x1s82312c.css';
import '../../css/z/zlql9ccie.css';
import '../../css/b/b7u0d7bpq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jh20_-blw"/><circle class="x1s82312c"/><circle class="zlql9ccie"/><path class="b7u0d7bpq"/></g>`,
		"fallback": "nodo:melting",
	});
}

export default Component;
