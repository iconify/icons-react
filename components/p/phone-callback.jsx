import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hgi6rxzak.css';
import '../../css/o/on5s586tf.css';
import '../../css/s/sm7qvns3s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hgi6rxzak"/><path class="on5s586tf"/><path class="sm7qvns3s"/></g>`,
		"fallback": "nodo:phone-callback",
	});
}

export default Component;
