import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/obwn3zl3a.css';
import '../../css/q/q3xz_-b9i.css';
import '../../css/j/jerj-8z2b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="obwn3zl3a"/><circle class="q3xz_-b9i"/><path class="jerj-8z2b"/></g>`,
		"fallback": "nodo:meat",
	});
}

export default Component;
