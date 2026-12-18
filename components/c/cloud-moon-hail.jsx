import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ic5f75rby.css';
import '../../css/c/cpq-kk38s.css';
import '../../css/j/jksu-ji1z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ic5f75rby"/><circle class="cpq-kk38s"/><circle class="jksu-ji1z"/></g>`,
		"fallback": "nodo:cloud-moon-hail",
	});
}

export default Component;
