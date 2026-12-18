import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ungkwibod.css';
import '../../css/g/g18m7um0o.css';
import '../../css/g/gte_chbla.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ungkwibod"/><circle class="g18m7um0o"/><path class="gte_chbla"/></g>`,
		"fallback": "nodo:packing-tape",
	});
}

export default Component;
