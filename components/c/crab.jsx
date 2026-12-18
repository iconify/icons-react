import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/njl-0fbqs.css';
import '../../css/u/ufrpfn6yd.css';
import '../../css/l/lrn1tqboh.css';
import '../../css/k/kzatybbqp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="njl-0fbqs"/><circle class="ufrpfn6yd"/><circle class="lrn1tqboh"/><path class="kzatybbqp"/></g>`,
		"fallback": "nodo:crab",
	});
}

export default Component;
