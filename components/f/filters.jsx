import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/updotqbkl.css';
import '../../css/k/k377wv3me.css';
import '../../css/n/nc5jv0bhh.css';
import '../../css/n/n8fqey0jw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="updotqbkl"/><circle class="k377wv3me"/><circle class="nc5jv0bhh"/><circle class="n8fqey0jw"/></g>`,
		"fallback": "siunta:filters",
	});
}

export default Component;
