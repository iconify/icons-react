import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/igxoohbhn.css';
import '../../css/m/m-eywzblb.css';
import '../../css/c/cwvmddbru.css';
import '../../css/e/etsai4vnm.css';
import '../../css/q/q9875fbpz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="igxoohbhn"/><path class="m-eywzblb"/><circle class="cwvmddbru"/><circle class="etsai4vnm"/><path class="q9875fbpz"/></g>`,
		"fallback": "nodo:sticker",
	});
}

export default Component;
